<?php
// Called by the reservation widget every few minutes while it is open, so that the session does not expire before the guest sends the form.
session_start();
header('Cache-Control: no-store');
http_response_code(204);
