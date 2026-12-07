<?php
/*
 * Regular-guest recognition for the statistics that survives the data-protection deletion period (cron/purge_reservation_data.php wipes name,
 * e-mail, phone and referer of a reservation after reservation_retention_days).
 *
 * Privacy design (pseudonymisation, not anonymisation - see the privacy notice):
 *  - the key of a guest is a keyed hash (HMAC-SHA256, shortened to 128 bit) of the normalised e-mail address, or of the phone number without one.
 *    The secret is the one of cl_secret() and lives on the server only, never in the database, so the hash cannot be turned back into an address
 *    or matched against an address list by anyone who only has the database.
 *  - it is kept in its own table tp_stat_guests (hash, number of visits, first and last visit), NOT on the reservation, and deleted
 *    GS_RETENTION_MONTHS after the last visit (gs_prune()). A guest can be erased on request with gs_forget(e-mail, phone).
 *  - the reservation only keeps numbers: reservation_visit_no (1 = first visit, 2 = second ...), reservation_gap_days (days since the guest's
 *    previous visit, NULL for a first visit), which cannot identify anyone, and reservation_ref_class (web | google | direct | q:<tag>), the class of the referer that is wiped.
 * Counting: only visits that took place (not cancelled, no waiting list, no no-show) count; a no-show carries the number it would have had.
 */
require_once __DIR__.'/feedback.class.php';
require_once __DIR__.'/cancel_link.class.php';

if (!defined('GS_RETENTION_MONTHS')) { define('GS_RETENTION_MONTHS', 24); }

function gs_ensure_schema() {
	static $done = false;
	if ($done) { return; }
	global $dbTables;
	$link = fb_db();
	mysqli_query($link, "CREATE TABLE IF NOT EXISTS ".fb_t('tp_stat_guests')." (
		`h` CHAR(32) NOT NULL PRIMARY KEY, `visits` SMALLINT UNSIGNED NOT NULL DEFAULT 0, `first_visit` DATE NOT NULL, `last_visit` DATE NOT NULL, KEY `last_visit` (`last_visit`)
		) ENGINE=MyISAM DEFAULT CHARSET=utf8");
	foreach (array('reservation_visit_no' => 'TINYINT UNSIGNED NULL DEFAULT NULL', 'reservation_ref_class' => 'VARCHAR(32) NULL DEFAULT NULL',
		'reservation_gap_days' => 'SMALLINT UNSIGNED NULL DEFAULT NULL') as $col => $def) {
		$has = mysqli_query($link, "SHOW COLUMNS FROM `".$dbTables->reservations."` LIKE '".$col."'");
		if ($has && mysqli_num_rows($has) === 0) { mysqli_query($link, "ALTER TABLE `".$dbTables->reservations."` ADD `".$col."` ".$def); }
	}
	// older installs created the column with 8 characters, too short for q:<tag>
	$col = mysqli_query($link, "SHOW COLUMNS FROM `".$dbTables->reservations."` LIKE 'reservation_ref_class'");
	$c = $col ? mysqli_fetch_assoc($col) : null;
	if ($c && stripos((string)$c['Type'], 'varchar(8)') === 0) { mysqli_query($link, "ALTER TABLE `".$dbTables->reservations."` MODIFY `reservation_ref_class` VARCHAR(32) NULL DEFAULT NULL"); }
	$done = true;
}

// the key of a guest ('' when there is neither a usable e-mail address nor a phone number)
function gs_key($email, $phone) {
	$em = strtolower(trim(html_entity_decode((string)$email, ENT_QUOTES, 'UTF-8')));
	$ph = preg_replace('/\D+/', '', html_entity_decode((string)$phone, ENT_QUOTES, 'UTF-8'));
	// +49 5121 ..., 0049 5121 ..., +49 (0)5121 ... and 05121 ... are the same number
	if (strpos($ph, '0049') === 0) { $ph = substr($ph, 4); } elseif (strpos($ph, '49') === 0 && strlen($ph) > 10) { $ph = substr($ph, 2); }
	$ph = ltrim($ph, '0');
	if (strpos($em, '@') !== false) { $raw = 'e:'.$em; }
	elseif (strlen($ph) >= 6) { $raw = 'p:'.$ph; }
	else { return ''; }
	return substr(hash_hmac('sha256', 'stat-guest|'.$raw, cl_secret()), 0, 32);
}

// class of a referer: q:<tag> (the booking link carried a ?quelle= tag, which is stored instead of a host) | web (own website) | google | direct (any other);
// '' when there is none. A host always contains a dot, a tag never does.
function gs_ref_class($referer) {
	$r = strtolower(trim((string)$referer));
	if ($r === '') { return ''; }
	if (preg_match('/^[a-z0-9_\-]{1,30}$/', $r)) { return 'q:'.$r; }
	return (strpos($r, 'amadeus-hildesheim') !== false) ? 'web' : ((strpos($r, 'google') !== false) ? 'google' : 'direct');
}

// hash => array('v' => number of visits already recorded, 'last' => date of the last of them); all of them lie before the reservations that still carry contact data
function gs_visits_map() {
	gs_ensure_schema();
	$map = array();
	foreach (fb_rows("SELECT h, visits, last_visit FROM ".fb_t('tp_stat_guests')) as $r) { $map[$r['h']] = array('v' => (int)$r['visits'], 'last' => $r['last_visit']); }
	return $map;
}

// whole days between two dates (YYYY-MM-DD), never negative
function gs_days_between($from, $to) {
	return max(0, (int)round((strtotime($to) - strtotime($from)) / 86400));
}

/*
 * Called by the purge job BEFORE the guest data of the reservations $ids is wiped: counts their visits and keeps only the numbers on the reservation.
 * Idempotent: a reservation with a reservation_visit_no (0 = not countable) is never counted twice. Returns the number of reservations processed.
 */
function gs_snapshot($ids) {
	gs_ensure_schema();
	global $dbTables;
	if (!$ids) { return 0; }
	$in = implode(',', array_map('intval', $ids));
	$rows = fb_rows("SELECT reservation_id AS id, reservation_date AS d, reservation_status AS st, reservation_hidden AS hid, reservation_wait AS wt, reservation_booker_name AS bk,
		reservation_referer AS ref, reservation_guest_email AS em, reservation_guest_phone AS ph
		FROM `".$dbTables->reservations."` WHERE reservation_id IN ($in) AND reservation_visit_no IS NULL ORDER BY reservation_date, reservation_time, reservation_id");
	$n = 0;
	foreach ($rows as $x) {
		$no = 0; $gap = null;
		$key = gs_key($x['em'], $x['ph']);
		if ($key !== '' && (int)$x['wt'] === 0 && (int)$x['hid'] === 0) {
			$cur = fb_row("SELECT visits, last_visit FROM ".fb_t('tp_stat_guests')." WHERE h = ?", 's', array($key));
			$visits = $cur ? (int)$cur['visits'] : 0;
			if ($cur && $visits > 0) { $gap = min(65000, gs_days_between($cur['last_visit'], $x['d'])); }
			if ((string)$x['st'] !== 'NSW') {
				fb_exec("INSERT INTO ".fb_t('tp_stat_guests')." (h, visits, first_visit, last_visit) VALUES (?, 1, ?, ?) ON DUPLICATE KEY UPDATE visits = visits + 1, last_visit = GREATEST(last_visit, VALUES(last_visit))",
					'sss', array($key, $x['d'], $x['d']));
			}
			$no = min($visits + 1, 250);
		}
		$rc = ((string)$x['bk'] === 'Contact Form') ? gs_ref_class($x['ref']) : '';
		fb_exec("UPDATE `".$dbTables->reservations."` SET reservation_visit_no = ?, reservation_ref_class = ?, reservation_gap_days = ? WHERE reservation_id = ?", 'isii',
			array($no, $rc === '' ? null : $rc, $gap, (int)$x['id']));
		$n++;
	}
	return $n;
}

// deletes the keys of guests who were not here for GS_RETENTION_MONTHS months; returns how many
function gs_prune() {
	gs_ensure_schema();
	$st = fb_exec("DELETE FROM ".fb_t('tp_stat_guests')." WHERE last_visit < DATE_SUB(CURDATE(), INTERVAL ".(int)GS_RETENTION_MONTHS." MONTH)");
	if (!$st) { return 0; }
	$n = mysqli_stmt_affected_rows($st); mysqli_stmt_close($st);
	return $n;
}

// erasure on request: removes the key of the guest with this e-mail address and/or phone number; returns how many keys were removed
function gs_forget($email, $phone = '') {
	gs_ensure_schema();
	$n = 0;
	foreach (array(gs_key($email, ''), gs_key('', $phone)) as $key) {
		if ($key === '') { continue; }
		$st = fb_exec("DELETE FROM ".fb_t('tp_stat_guests')." WHERE h = ?", 's', array($key));
		if ($st) { $n += mysqli_stmt_affected_rows($st); mysqli_stmt_close($st); }
	}
	return $n;
}
