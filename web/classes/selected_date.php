<?php
/*
 * The date the backend and the booking widget work on is kept in the session. A date that has
 * passed in the meantime must not stick there (the widget then showed "today" in the picker but
 * the times and notices of the old day).
 *
 * Widget:  a past date is never valid, today is used instead.
 * Backend: past days can be looked at; only a past date left over from an earlier working day is
 *          replaced. The working day changes at 4 am, so a late shift keeps its day.
 *
 * $date     date from the session or the address (Y-m-d)
 * $explicit the date was asked for in this very request (calendar click)
 * $seen     working day of the last request of this session ('' = unknown)
 */
function selected_date_fresh($date, $explicit, $seen, $widget, $now) {
	if ($widget) {
		$today = date('Y-m-d', $now);
		return $date < $today ? $today : $date;
	}
	$day = selected_date_workday($now);
	if (!$explicit && $seen !== $day && $date < $day) {
		return $day;
	}
	return $date;
}

function selected_date_workday($now) {
	return date('Y-m-d', $now - 4 * 3600);
}
