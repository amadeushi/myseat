<?php
require_once __DIR__ . '/../classes/mysql_compat.php';
// prevent dangerous input
secureSuperGlobals();
// init variables
$_SESSION['token'] = (isset($_SESSION['token'])) ? $_SESSION['token'] : 0;

// CSRF - Secure forms with token
if (isset($_POST)){
 $form_action = (isset($_POST['action'])) ? $_POST['action'] : '';

 if (isset($_POST['token']) && $_SESSION['token'] == $_POST['token']) {
	// submitted forms storage
	if ($form_action=='save_res') {
		// Out of order; see ajax/process_reservation.php
		//$resultQuery = writeForm($dbTables->reservations);
	}else if ($form_action=='save_book' &&  (int)$_POST['verify'] == 4) {
		$resultQuery = writeForm($dbTables->reservations);
	}else if ($form_action=='save_out') {
		$resultQuery = writeForm($dbTables->outlets);
	}else if ($form_action=='save_maitre') {
		$resultQuery = writeForm($dbTables->maitre);
	}else if ($form_action=='save_set') {
		$resultQuery = writeForm($dbTables->settings);
	}else if ($form_action=='save_evnt') {
		$resultQuery = writeForm($dbTables->events);
	}else if ($form_action=='save_ldgr') {
		if (($_POST['type'] == 'credit' && $_POST['amount'] > 0) || ($_POST['type'] == 'debit' && $_POST['amount'] < 0)) {
			$_POST['amount'] = $_POST['amount'] * -1;
		}else if ($_POST['type'] == 'debit' && $_POST['amount'] < 0) {
			$_POST['amount'] = $_POST['amount'] * -1;
		}
		$resultQuery = writeForm($dbTables->ledger);
	}else if ($form_action=='save_prpty') {
		$resultQuery = writeForm($dbTables->properties);
		$_SESSION['property'] = $resultQuery;
		$_SESSION['propertyID'] = $resultQuery;
	}else if ($form_action=='save_usr') {
		// PHP check for a unique username
		// secures the Javascript check
		if(isSet($_POST['username'])){
			$value = $_POST['username'];
			$sql_check = querySQL('check_username');
		}
		$id = writeForm($dbTables->plc_users);
		if(mysql_num_rows($sql_check) < 1 ){
			if($_POST['active']==0){
				include('classes/confirmation.class.php');
			}
		}
	}
 }
}

if (isset($_GET)){
	$form_action = (isset($_GET['action'])) ? $_GET['action'] : '';

	if ($form_action=='plugins') {
		include('ajax/modify_plugins.php');
	}
}

// CSRF - Secure forms with token
$token = md5(uniqid(rand(), true)); 
$_SESSION['token'] = $token;

// id of outlet
if (isset($_GET['outletID'])) {
	$_SESSION['outletID'] = (int)$_GET['outletID'];
}else if ( empty($_SESSION['outletID']) ){
	$_SESSION['outletID'] = querySQL('web_standard_outlet');
}

/*
if (!$_SESSION['outletID']) {
	$_SESSION['outletID'] = ($_GET['outletID']) ? (int)$_GET['outletID'] : querySQL('standard_outlet');
}else if ($_GET['outletID']) {
	$_SESSION['outletID'] = (int)$_GET['outletID'];
}
*/

if (isset($_POST['reservation_outlet_id'])) {
	$_SESSION['outletID'] = (int)$_POST['reservation_outlet_id'];
}

// id of event
if (isset($_GET['eventID'])) {
	$_SESSION['eventID'] = ($_GET['eventID']) ? (int)$_GET['eventID'] : 0;
}else if (isset($_POST['eventID'])) {
	$_SESSION['eventID'] = ($_POST['eventID']) ? (int)$_POST['eventID'] : 0;
}

// id of property
if (empty($_SESSION['propertyID'])) {
	if (isset($_GET['propertyID'])) {
		$_SESSION['propertyID'] = ($_GET['propertyID']) ? (int)$_GET['propertyID'] : 0;
	}else if (isset($_POST['propertyID'])) {
		$_SESSION['propertyID'] = ($_POST['propertyID']) ? (int)$_POST['propertyID'] : 0;
	}else {
		$_SESSION['propertyID'] = 0;
	}
}

// id of user
if (isset($_GET['userID'])) {
	$_SESSION['userID'] = ($_GET['userID']) ? (int)$_GET['userID'] : 0;
}else if (isset($_POST['userID'])) {
	$_SESSION['userID'] = ($_POST['userID']) ? (int)$_POST['userID'] : 0;
}

// id of reservation
if (isset($_GET['resID'])) {
	$_SESSION['resID'] = ($_GET['resID']) ? (int)$_GET['resID'] : 0;
}else if (isset($_POST['resID'])) {
	$_SESSION['resID'] = ($_POST['resID']) ? (int)$_POST['resID'] : 0;
}

// id of country
if (isset($_GET['countryID'])) {
	$_SESSION['countryID'] = $_GET['countryID'];
}else if (isset($_POST['countryID'])) {
	$_SESSION['countryID'] = $_POST['countryID'];
}else if((!isset($this_page)) || ($this_page != "detail")) {
	$_SESSION['countryID'] = '%';
}

// id of city
if (isset($_GET['city'])) {
	$_SESSION['city'] = $_GET['city'];
}else if (isset($_POST['city'])) {
	$_SESSION['city'] = $_POST['city'];
}else if((!isset($this_page)) || ($this_page != "detail")) {
	$_SESSION['city'] = '%';
}

//prevent division by zero
$_SESSION['selOutlet']['outlet_max_capacity'] = (isset($_SESSION['selOutlet']['outlet_max_capacity'])) ? $_SESSION['selOutlet']['outlet_max_capacity'] : 1;

// selected date
if (empty($_SESSION['selectedDate'])) {
	$_SESSION['selectedDate'] = buildDate($settings['dbdate'],date('d'),date('m'),date('Y'));
}elseif (isset($_GET['selectedDate']) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $_GET['selectedDate'])) {
	$_SESSION['selectedDate'] = $_GET['selectedDate'];
}
elseif (isset($_POST['selectedDate']) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $_POST['selectedDate'])) {
    $_SESSION['selectedDate'] = $_POST['selectedDate'];
}
if (empty($_SESSION['selectedDate'])) {
	$_SESSION['selectedDate'] = buildDate($settings['dbdate'],date('d'),date('m'),date('Y'));
}
// a day that has passed in the meantime does not stick in the session (see classes/selected_date.php)
require_once __DIR__.'/../classes/selected_date.php';
$_SESSION['selectedDate'] = selected_date_fresh($_SESSION['selectedDate'], !empty($_GET['selectedDate']) || !empty($_POST['selectedDate']), $_SESSION['selectedDate_seen'] ?? '', !empty($booking_widget), time());
$_SESSION['selectedDate_seen'] = selected_date_workday(time());


list($sj,$sm,$sd)               = explode("-",$_SESSION['selectedDate']);
$_SESSION['selectedDate_user']   = buildDate($general['dateformat'] ?? '',$sd,$sm,$sj);
$_SESSION['selectedDate_saison'] = $sm.$sd;
$_SESSION['selectedDate_year']	 = $sj;


// +++ memorize selected outlet details +++
// ++++++++++++++++++++++++++++++++++++++++
// only load when outlet is changed
if (isset($_GET['outletID']) || (	isset($_SESSION['outletID'])
								&&	isset($_SESSION['selOutlet']['outlet_id'])
								&&	$_SESSION['outletID'] != $_SESSION['selOutlet']['outlet_id'] )
	// also load them when they are missing altogether, e.g. right after a fresh login:
	// without them the day view dies in getAvailability() (no average duration)
	|| ( !empty($_SESSION['outletID']) && empty($_SESSION['selOutlet']['outlet_id']) )
	) {
	$_SESSION['selOutlet'] = array();
	$rows = querySQL('db_outlet_info');
	if($rows){
		foreach ($rows as $key => $value) {
			$_SESSION['selOutlet'][$key] = $value;
		}
		// memorize open times
		$_SESSION['open_time'] = $_SESSION['selOutlet']['outlet_open_time'];
		$_SESSION['close_time'] = $_SESSION['selOutlet']['outlet_close_time'];
	}
}

// Check if selected date is within open times of outlet
if (isset($_SESSION['selectedDate_saison'])
	&& isset($_SESSION['selOutlet']['saison_start'])
	&& isset($_SESSION['selOutlet']['saison_end'])
		&& !($_SESSION['selectedDate_saison']>=$_SESSION['selOutlet']['saison_start']
		&& $_SESSION['selectedDate_saison']<=$_SESSION['selOutlet']['saison_end'])
	){
		// if not, go to standard outlet
		if(	$_SESSION['page'] == 2 || $_SESSION['page']=='' ){
		  	$outlets = querySQL('db_outlets');
			foreach($outlets as $row) {
			 if ( ($row->saison_start<=$row->saison_end 
				 && $_SESSION['selectedDate_saison']>=$row->saison_start 
				 && $_SESSION['selectedDate_saison']<=$row->saison_end)
				) {
				$_SESSION['outletID'] = $row->outlet_id;
				}
			}
			$rows = querySQL('db_outlet_info');
				if($rows){
					foreach ($rows as $key => $value) {
						$_SESSION['selOutlet'][$key] = $value;
					}
				}
				// memorize open times
				$_SESSION['open_time'] = $_SESSION['selOutlet']['outlet_open_time'];
				$_SESSION['close_time'] = $_SESSION['selOutlet']['outlet_close_time'];
		}
	}
	// Set back original open times
	if (isset($_SESSION['open_time']) && isset($_SESSION['close_time'])) {
		$_SESSION['selOutlet']['outlet_open_time'] = $_SESSION['open_time'];
		$_SESSION['selOutlet']['outlet_close_time'] = $_SESSION['close_time'];
	}
	
	// Set daily outlet open/close time
	// overwrite the standard times with the daily ones
	$weekday = date("w",strtotime($_SESSION['selectedDate']));
	$field_open = $weekday.'_open_time';
	$field_close = $weekday.'_close_time';
	$break_open = $weekday.'_open_break';
	$break_close = $weekday.'_close_break';
	//echo $_SESSION['selOutlet']['outlet_open_time']."//".$_SESSION['selOutlet']['outlet_close_time']."<br/>";
	// a day counts as customized once its opening time has been set explicitly;
	// only then can '00:00:00' in the closing time mean an actual midnight close
	// instead of "not set" (both fields otherwise default to '00:00:00')
	$day_is_customized = isset($_SESSION['selOutlet'][$field_open]) && $_SESSION['selOutlet'][$field_open] != '00:00:00';
	if ($day_is_customized) {
		$_SESSION['selOutlet']['outlet_open_time'] = $_SESSION['selOutlet'][$field_open];
		if (isset($_SESSION['selOutlet'][$field_close])) {
			$_SESSION['selOutlet']['outlet_close_time'] = $_SESSION['selOutlet'][$field_close];
		}
	} elseif (isset($_SESSION['selOutlet'][$field_close]) && $_SESSION['selOutlet'][$field_close] != '00:00:00') {
		$_SESSION['selOutlet']['outlet_close_time'] = $_SESSION['selOutlet'][$field_close];
	}
	
	// set break times
	if (isset($_SESSION['selOutlet'][$break_open]) && isset($_SESSION['selOutlet'][$break_close])) {
		$_SESSION['selOutlet']['outlet_open_break'] = $_SESSION['selOutlet'][$break_open];
		$_SESSION['selOutlet']['outlet_close_break'] = $_SESSION['selOutlet'][$break_close];
	}
	//echo $_SESSION['selOutlet']['outlet_open_time']."//".$_SESSION['selOutlet']['outlet_close_time'];

require_once __DIR__.'/../classes/maitre.class.php';
maitre_ensure_columns();   // own opening hours of a date (day details)
$rows = querySQL('maitre_info');
foreach($rows as $row) {
	$maitre['maitre_id'] = $row->maitre_id;
	$maitre['maitre_ip'] = $row->maitre_ip;
	$maitre['maitre_author'] = $row->maitre_author;
	$maitre['maitre_timestamp'] = $row->maitre_timestamp;
	$maitre['maitre_comment_day'] = $row->maitre_comment_day;
	$maitre['outlet_child_tables'] = ($row->outlet_child_tables) ? $row->outlet_child_tables : 0;
	$maitre['outlet_child_capacity'] = ($row->outlet_child_capacity) ? $row->outlet_child_capacity : 0;
	$maitre['passerby_max_pax'] = ($row->outlet_child_passer_max_pax) ? $row->outlet_child_passer_max_pax : 0;
	$maitre['day_open_time'] = isset($row->day_open_time) ? $row->day_open_time : null;
	$maitre['day_close_time'] = isset($row->day_close_time) ? $row->day_close_time : null;
	// own hours for this date win over the weekday hours (no break times)
	maitre_apply_day_hours($_SESSION['selOutlet'], $maitre['day_open_time'], $maitre['day_close_time']);
}


// selected tabs
if (isset($_GET['p'])) {
	$_SESSION['page'] = (int)$_GET['p'];
}else if ( empty($_SESSION['page']) ){
	$_SESSION['page'] = 2;
}

//selected subtabs
$q = (isset($_GET['q'])) ? (int)$_GET['q'] : 1;

// selected reservations/storno
// 0 = confirmed
// 1 = canceled
$_SESSION['storno'] = (isset($_GET['s'])) ? (int)$_GET['s'] : 0;

// selected waitlist
// 0 = reservation
// 1 = waitlist
// 2 = secondseating
$_SESSION['wait'] = (isset($_GET['w'])) ? (int)$_GET['w'] : 0;

// selected button
if (isset($_GET['btn'])) {
	$_SESSION['button'] = (int)$_GET['btn'];
}else if (empty($_SESSION['button'])){
	$_SESSION['button'] = 1;
}

// reservation detail edit
if(isset($_GET['resedit'])){
	if ($_GET['resedit']==1) {
		$resedit = 'ON';
	}
}else{
	$resedit = 'OFF';
}

// package code
$_SESSION['pk_code'] = ( isset($_GET['pk']) ) ? $_GET['pk'] : 'CXL';

// searchquery
$searchquery = '';
if(isset($_POST['searchquery'])){
	// an empty search stays non-empty ('%') so the results page still opens; it matches everything
	$searchquery = trim($_POST['searchquery']);
	if ($searchquery === '') { $searchquery = '%'; }
	$q = 4;
}

// Last ID of reservation table for ajax realtime updates
$_SESSION['max_id'] = querySQL('max_id');

?>

