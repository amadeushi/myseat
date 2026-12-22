<?php
/*
 * "Gemeinsam stempeln": people of one household stay separate customers (name, addresses, orders, note), only the stamp card is counted together.
 * Nothing is moved: every stamp stays with the keys of the person who collected it. The table only says which guest keys (hashes of phone / e-mail)
 * belong to one group; counting stamps and finding stamp vouchers then looks at all of them. Taking a person out of the group undoes it.
 * Only stamp vouchers are shared; the other personal vouchers (free extra, complaint) stay with their guest.
 */
define('SHOP_STAMP_SHARE_MAX', 4);

function shop_stamp_share_schema() {
	static $done = false;
	if ($done) { return; }
	$done = true;
	fb_exec("CREATE TABLE IF NOT EXISTS ".fb_t('tp_shop_stamp_share')." (khash VARCHAR(64) NOT NULL PRIMARY KEY, grp VARCHAR(40) NOT NULL, person VARCHAR(64) NOT NULL,
		created_at DATETIME NOT NULL, created_by VARCHAR(60) NOT NULL DEFAULT '', KEY grp (grp)) DEFAULT CHARSET=utf8mb4");
}
// only hashes go into the SQL text
function shop_stamp_share_clean($keys) {
	$out = array();
	foreach ((array)$keys as $k) { $k = (string)$k; if (preg_match('/^[A-Za-z0-9]{1,64}$/', $k)) { $out[$k] = true; } }
	return array_map('strval', array_keys($out));
}
function shop_stamp_share_list($keys) { return "'".implode("','", $keys)."'"; }
// the given keys plus those of everybody who collects on the same card
function shop_stamp_share_keys($keys) {
	$own = shop_stamp_share_clean($keys);
	if (!$own) { return array(); }
	foreach (shop_stamp_share_persons($own) as $k) { $own = array_merge($own, $k); }
	return shop_stamp_share_clean($own);
}
// the WHERE part for stamps and stamp vouchers of this card; matches nothing without keys
function shop_stamp_share_sql($keys) {
	$all = shop_stamp_share_keys($keys);
	if (!$all) { return '1 = 0'; }
	$in = shop_stamp_share_list($all);
	return "(guest_key IN ($in) OR guest_key2 IN ($in))";
}
// the persons of the card these keys are on: array(person => its keys); empty when the card is not shared
function shop_stamp_share_persons($keys) {
	$own = shop_stamp_share_clean($keys);
	if (!$own) { return array(); }
	shop_stamp_share_schema();
	$out = array();
	foreach (fb_rows("SELECT khash, person FROM ".fb_t('tp_shop_stamp_share')." WHERE grp IN (SELECT grp FROM (SELECT grp FROM ".fb_t('tp_shop_stamp_share')." WHERE khash IN (".shop_stamp_share_list($own).")) g)") as $r) { $out[$r['person']][] = $r['khash']; }
	return $out;
}
// puts two persons (their ids and keys) on one card; an existing group of either side comes along
function shop_stamp_share_add($idA, $keysA, $idB, $keysB, $by) {
	$a = shop_stamp_share_clean($keysA); $b = shop_stamp_share_clean($keysB);
	if (!$a || !$b) { return array('ok' => false, 'error' => 'Ohne Telefonnummer oder E-Mail-Adresse lässt sich keine Stempelkarte teilen.'); }
	shop_stamp_share_schema();
	$t = fb_t('tp_shop_stamp_share');
	$grps = array();
	foreach (fb_rows("SELECT DISTINCT grp FROM $t WHERE khash IN (".shop_stamp_share_list(array_merge($a, $b)).")") as $r) { $grps[] = $r['grp']; }
	$persons = array((string)$idA => true, (string)$idB => true);
	if ($grps) { foreach (fb_rows("SELECT DISTINCT person FROM $t WHERE grp IN (".shop_stamp_share_list($grps).")") as $r) { $persons[$r['person']] = true; } }
	if (count($persons) > SHOP_STAMP_SHARE_MAX) { return array('ok' => false, 'error' => 'Auf einer Karte können höchstens '.SHOP_STAMP_SHARE_MAX.' Kunden stempeln.'); }
	$grp = $grps ? $grps[0] : bin2hex(random_bytes(12));
	if (count($grps) > 1) { fb_exec("UPDATE $t SET grp = ? WHERE grp IN (".shop_stamp_share_list($grps).")", 's', array($grp)); }
	$now = date('Y-m-d H:i:s');
	foreach (array(array($idA, $a), array($idB, $b)) as $side) {
		foreach ($side[1] as $k) { fb_exec("REPLACE INTO $t (khash, grp, person, created_at, created_by) VALUES (?, ?, ?, ?, ?)", 'sssss', array($k, $grp, (string)$side[0], $now, mb_substr((string)$by, 0, 60))); }
	}
	return array('ok' => true);
}
// takes the person with these keys off the card; a group of one is no group
function shop_stamp_share_remove($keys) {
	$own = shop_stamp_share_clean($keys);
	if (!$own) { return 0; }
	shop_stamp_share_schema();
	$t = fb_t('tp_shop_stamp_share');
	$rows = fb_rows("SELECT DISTINCT grp, person FROM $t WHERE khash IN (".shop_stamp_share_list($own).")");
	foreach ($rows as $r) {
		fb_exec("DELETE FROM $t WHERE grp = ? AND person = ?", 'ss', array($r['grp'], $r['person']));
		$left = fb_row("SELECT COUNT(DISTINCT person) AS n FROM $t WHERE grp = ?", 's', array($r['grp']));
		if ((int)$left['n'] < 2) { fb_exec("DELETE FROM $t WHERE grp = ?", 's', array($r['grp'])); }
	}
	return count($rows);
}
