=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=
=-=                                       =-=
=-=           mySeat README               =-=
=-=                                       =-=
=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=
=-= Version: 4.5.0                         =-=
=-= Date:    30.09.2026                   =-=
=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=


mySeat - Restaurant Reservation software.

Beautifully simple restaurant reservations.
Collaborate effortlessly on reservations.
mySeat will help you keep track of your reservations with ease.


News
====

 * Current fork (PHP 8 port, new booking form and backend theme) - http://github.com/amadeushi/myseat
 * Runs on PHP 8.x with mysqli (tested on PHP 8.5, MariaDB 12.3); no database changes since v0.2160
 * New Repo - http://github.com/apmuthu/myseat
 * Get the latest tarball at: https://nodeload.github.com/apmuthu/myseat/tar.gz/master
 * Add Property Vulnerability Workaround - rename and disable web/properties.php when not needed

 
VERSIONING
==========

From v1.0.0 this fork uses Semantic Versioning (MAJOR.MINOR.PATCH). The old 0.2xxx counter
came from the upstream project (mySeat, last seen at v0.2166) and was raised with every small
change; it said nothing about scope. The fork has since grown far beyond it, so the numbering
starts fresh. The 0.2xxx entries below stay as history.

 * MAJOR (X.0.0)  a large theme, or a change that needs action on the server: new required
                  settings in config.general.php, a new cron job, a database step
 * MINOR (1.X.0)  a new feature that needs nothing from you: a new mail, a new backend area
 * PATCH (1.0.X)  a fix or polish, nothing to do

Every release: update $sw_version in web/main_page.php, add a changelog entry here, tag the
commit (git tag vX.Y.Z). Based on mySeat by Bernd Orttenburger and contributors, GPL v3.


CHANGELOG
=========

Versions 0.2161 - 3.0.0 are maintained in http://github.com/amadeushi/myseat.
No manual database update is needed for any of them (the table plan (v0.2171, v0.2172) creates its own
tp_* tables on first use). Optional new settings for
config/config.general.php (defaults apply when missing):
  $settings['lastBookingMinutes'] = 60;   (v0.2165)  last online booking, minutes before closing
  $settings['brandName'] = 'Amadeus';     (v0.2166)  name shown in the backend header and login

2026-12-29 == mySeat v6.105.3 == amadeushi - http://github.com/amadeushi/myseat
- Lieferbildschirm: eigene Station "Bereit" (fertig gekocht, noch nicht losgefahren)

2026-12-29 == mySeat v6.105.2 == amadeushi - http://github.com/amadeushi/myseat
- Lieferbildschirm: "Geliefert" statt "An der Tür" - eine erledigte Lieferung bleibt zwei Minuten am Ende der Linie stehen; die Punkte rutschen dabei nicht mehr rueckwaerts

2026-12-29 == mySeat v6.105.1 == amadeushi - http://github.com/amadeushi/myseat
- Lieferbildschirm: "Angenommen" ist in "In der Küche" aufgegangen (drei Stationen); Text am QR-Code zum Schnitzel; "und ... weitere" mittig

2026-12-29 == mySeat v6.105.0 == amadeushi - http://github.com/amadeushi/myseat
- Bildschirm im Restaurant (order/signage.php, fuer Anthias): Lieferungen und Abholungen je Station, ohne Gastdaten, mit QR-Code zum Shop
- Einstellungen > Lieferservice > Anbindungen: Bildschirm ein- und ausschalten, fertigen Link kopieren, neuen Link erzeugen

2026-12-29 == mySeat v6.104.2 == amadeushi - http://github.com/amadeushi/myseat
- Reservierungswidget: ohne Sitzung erscheint das Formular statt der Fehlerseite
- Buchen nach abgelaufener Sitzung: zurueck ins ausgefuellte Formular statt Serverfehler; die Seite haelt die Sitzung wach (api/keepalive.php)
- Widget, Absageseite, Gutscheinshop, kleine Gaesteseiten und Mails: gleiche Schrift und 8px-Ecken wie die Bestellseiten

2026-12-29 == mySeat v6.104.1 == amadeushi - http://github.com/amadeushi/myseat
- Konfiguratoren: die Liste der gewählten Zutaten ist kompakter, am Handy wird keine mehr
  angeschnitten.

2026-12-29 == mySeat v6.104.0 == amadeushi - http://github.com/amadeushi/myseat
- Gästeseiten (Bestellseite, Kasse, Status, Bestell-Chat) neu gestaltet: besser lesbare Schrift
  (Source Sans 3, liegt auf dem eigenen Server), ruhigere Ecken statt Pillen, aufgeräumter Kopf.
- Statusseite: kürzer und klarer sortiert, mit sichtbarem Knopf für "Fehlt etwas?".
- Pizza-, Flammkuchen- und Schnitzel-Konfigurator: Zeus-Würfel auf dem Tisch, die eigene Auswahl
  als gut lesbare Liste mit Entfernen-Kreuz.
- Behoben: Kundenkonto ragte am Handy aus dem Bildschirm; Titel im Pizza-Konfigurator wurde
  buchstabenweise umbrochen; ungleiche Knöpfe im Anmeldefenster.

2026-12-28 == mySeat v6.103.0 == amadeushi - http://github.com/amadeushi/myseat
- Arbeitsbildschirme (Disposition, Küchenmonitor, Fahrerkarte, Tagesbericht): neue, besser lesbare
  Schrift (Atkinson Hyperlegible Next, liegt auf dem eigenen Server), nur noch zwei Eckenradien und
  ruhigere Farben bei Überschriften und Anzahlen.
- Disposition im Querformat: Die Uhrzeit steht immer oben im Kartenkopf, die Zähler in der
  Kopfleiste entfallen (die Zahlen stehen an den Spalten). Ohne empfohlene Zeit ist kein
  Minuten-Knopf mehr hervorgehoben.

2026-12-27 == mySeat v6.102.3 == amadeushi - http://github.com/amadeushi/myseat
- Fahrerkarte: Meldet ein Fahrer einen Standort weit außerhalb des Liefergebiets, blieb die Karte
  leer. Der Ausschnitt richtet sich jetzt nur nach Punkten im Liefergebiet, und die Karte zoomt
  nicht weiter heraus, als Kacheln vorhanden sind.

2026-12-24 == mySeat v6.102.2 ==amadeushi - http://github.com/amadeushi/myseat
- Bestätigungsseite für Gäste (Link aus der Mail): Das Datum fehlte, es stand nur der Wochentag
  da. Die Seite liest das Datumsformat jetzt erst, wenn der Betrieb der Reservierung feststeht.

2026-12-22 == mySeat v6.102.1 == amadeushi - http://github.com/amadeushi/myseat
- Uber-Eats-Bons: Die Anweisung an das Lesemodell nennt jetzt alle Adresszusätze (Etage,
  Apartment, Gebäudename, Code). Ohne den Satz ließen die neuen Modelle sie weg. n8n liest
  seit heute mit gpt-6.1-terra, weil OpenAI gpt-4.1 am 14.01.2027 abschaltet.

2026-12-22 == mySeat v6.102.0 == amadeushi - http://github.com/amadeushi/myseat
- Küchenbon und Küchenmonitor besser lesbar: keine zerschnittenen Wörter mehr auf dem Bon,
  kurze einheitliche Namen, ein Soßen-Block unter den Gerichten (auch die Soßen, die zum
  Gericht gehören), Lachs mit Brokkoli oder Spinat markiert, größere Schrift, Zusätze
  eingerückt und Gästenotiz weiß auf schwarz.
- Küchenmonitor: lange Bestellungen verkleinern sich selbst, "Neu" steht an neuen Karten,
  verspätete haben einen roten Rahmen, Menge ab 2 ist hervorgehoben, Lieferung und
  Abholung tragen ein Symbol.

2026-12-22 == mySeat v6.101.1 == amadeushi - http://github.com/amadeushi/myseat
- Kunden: Macht ein versehentlicher Handstempel die Karte voll, nimmt "Letzten Stempel
  zurücknehmen" am Gutschein beides zurück: der Stempel und der unbenutzte Gutschein werden
  gelöscht, die übrigen Stempel liegen wieder offen auf der Karte.

2026-12-22 == mySeat v6.101.0 == amadeushi - http://github.com/amadeushi/myseat
- Kundenkonto: bis zu fünf Lieferadressen anlegen, ändern, entfernen und eine als Standard
  wählen. An der Online-Kasse wird eine gespeicherte angetippt oder eine neue per Häkchen
  gespeichert.
- Es ist dasselbe Adressbuch wie unter Kunden: Gäste mit Konto sehen, was dort für sie
  eingetragen wird (samt Hinweis). Ein Konto sieht nur Adressen zu seiner bestätigten
  Nummer oder Mailadresse.
- "Konto löschen" entfernt auch die Adressen.

2026-12-22 == mySeat v6.100.0 == amadeushi - http://github.com/amadeushi/myseat
- Kunden: Name (Schreibweise) und bis zu fünf Adressen je Kunde bearbeiten, eine davon als
  Standard. Adressen früherer Lieferungen lassen sich mit einem Tipp übernehmen.
- Kasse: Name und Standardadresse kommen von der Kundenkarte, weitere Adressen stehen
  beim Anrufer zum Antippen. Die Namenssuche findet die korrigierte Schreibweise.
- Gemeinsam stempeln: In der Kundenkarte lassen sich bis zu vier Kunden eines Haushalts auf
  eine Stempelkarte legen. Name, Adressen und Bestellungen bleiben getrennt, den Gutschein
  kann jeder von ihnen einlösen (einmal). Nach dem Trennen hat jeder wieder seine eigenen
  offenen Stempel. Neue Tabelle tp_shop_stamp_share, sie entsteht von selbst.
- Alte Bestellungen bleiben unverändert. "Daten löschen" und "Auskunft drucken" erfassen
  die neuen Angaben. Zwei neue Tabellen (tp_shop_customer_names, -_addresses), sie
  entstehen von selbst.

2026-12-22 == mySeat v6.99.2 == amadeushi - http://github.com/amadeushi/myseat
- Telefonannahme: der Anrufer wird unabhängig von der Schreibweise der Nummer erkannt
  (0176..., +49176..., 0049 176 ...). Historie, Anzahl, offene Bestellung von heute und
  Lieblingsgerichte suchten vorher nach dem exakten Text.
- Telefonannahme: ab drei Buchstaben im Namensfeld werden bisherige Gäste vorgeschlagen
  (Name, Nummer, Straße). Ein Tipp übernimmt Nummer, Name und letzte Lieferadresse,
  danach erscheinen Historie, Stempel und Gutschein wie nach dem Eintippen der Nummer.

2026-12-22 == mySeat v6.99.1 == amadeushi - http://github.com/amadeushi/myseat
- Reservierungswidget: ein gemerktes, inzwischen vergangenes Datum wird durch heute ersetzt.
  Vorher stand im Feld heute, Uhrzeiten und Hinweise galten aber für den alten Tag.
- Backend: ein vergangenes Datum, das von einem früheren Tag in der Sitzung übrig ist,
  springt auf heute. Vergangene Tage lassen sich weiter ansehen. Der Arbeitstag
  wechselt um 4 Uhr.

2026-12-16 == mySeat v6.99.0 == amadeushi - http://github.com/amadeushi/myseat
- Stempelkarte: telefonische Bestellungen (Kasse) werden beim Abschluss automatisch
  gestempelt, auch ohne Kundenkonto. Hat die Nummer ein Konto, landet der Stempel dort.
  Online-Bestellungen brauchen weiter ein Konto. Ohne Konto geht keine Stempel-Mail raus,
  der Gutschein einer vollen Karte wird wie gewohnt gemeldet.
- Abschalten je Nummer/Kunde: Knopf "Nicht stempeln" beim Anrufer in der Telefonannahme
  oder Merkmal "Am Telefon nicht stempeln" in der Kundenkarte.
- Kasse: ein Stempelgutschein des Anrufers wird wie im Onlineshop von selbst abgezogen,
  sobald der Warenwert den Gutscheinbetrag erreicht. "Doch nicht" hebt ihn auf,
  ein Rabatt ersetzt ihn (beides zusammen geht nicht).

2026-12-16 == mySeat v6.98.4 == amadeushi - http://github.com/amadeushi/myseat
- Kasse (telefonische Bestellung): hat die angerufene Nummer einen Stempelgutschein, steht
  das jetzt als goldener Hinweis mit Betrag, "Dem Gast sagen", Ablaufdatum und Knopf
  "Einloesen" im festen Bereich oben im Bon (bisher nur eine graue Zeile bei den
  Kundendaten). Geschenkgutscheine werden weiter ueber Nummer und Code geprueft.

2026-12-14 == mySeat v6.98.3 == amadeushi - http://github.com/amadeushi/myseat
- Reservierung bearbeiten: das Datum steht jetzt oben als normales Datumsfeld und ist
  direkt aenderbar (vorher versteckt unter "Details", nach der Auswahl zeigte es weiter
  das alte Datum). Beim Wechsel des Tages werden die freien Tische neu geladen; bisher
  gewaehlte Tische, die am neuen Tag nicht frei sind, werden abgewaehlt (Hinweis).
  Die Uhrzeitenliste richtet sich weiter nach den Oeffnungszeiten des alten Tages.
  Der Gast wird nicht automatisch informiert.

2026-12-09 == mySeat v6.98.2 == amadeushi - http://github.com/amadeushi/myseat
- Disposition, Fahrerkarte und Kasse: die Rueckfragen "Wirklich zurueckgeben?",
  "Wirklich die ganze Tour?" und "Wirklich zurücknehmen?" sind weg. Ein Tipp genuegt,
  der Knopf zaehlt 4 Sekunden herunter ("Rueckgaengig (3)") und fuehrt es dann aus; ein
  Tipp darauf in dieser Zeit bricht ab. In der ersten 0,7 Sekunde reagiert er nicht, ein
  gewohnter zweiter Tipp loest also nichts zurueck. "Wirklich ablehnen?" bleibt
  (der Gast bekommt dabei eine Nachricht).
- Tischplan: Bereich oder Tisch loeschen und das Umschalten auf "Tischplan entscheidet"
  fragen nicht mehr "Ja, wirklich", sondern laufen nach 4 Sekunden mit "Rueckgaengig (n)".
  "Trotzdem zuweisen?" bei Warnungen bleibt (dort muss die Warnung gelesen werden).

2026-12-09 == mySeat v6.98.1 == amadeushi - http://github.com/amadeushi/myseat
- Kuechenmonitor: "Fertig" braucht nur noch einen Tipp. Die Rueckfrage "Wirklich
  fertig?" mit dem zweiten Tipp ist weg (ein Tipp, der zu spaet kam oder bei einer
  Neuzeichnung der Karte verloren ging, zaehlte nicht). Stattdessen wartet die
  Meldung 4 Sekunden, der Knopf zeigt einen Balken und "Rueckgaengig". In den
  ersten 0,7 Sekunden reagiert er nicht, ein gewohnter zweiter Tipp nimmt also
  nichts zurueck. Der Gast bekommt seine Nachricht erst beim Absenden. Wird die
  Seite in dieser Zeit verlassen, geht die Meldung sofort raus.
- Kuechenmonitor, Liste "Erledigt": neuer Knopf "Zurueck in die Kueche" (wenn man eine
  Bestellung die 4 Sekunden lang nicht zurueckgenommen hat). Er erscheint bei Bestellungen
  im Status "fertig" und holt sie ohne Rueckfrage aufs Board (Status "angenommen"). Nicht
  moeglich, sobald ein Fahrer die Lieferung hat, sie unterwegs oder abgeschlossen ist.
  Der Gast bekommt dabei keine zweite "angenommen"-Nachricht; was er als "abholbereit"
  schon erhalten hat, laesst sich nicht zurueckholen (der Monitor weist darauf hin).
  Eine Tour, zu der die Bestellung gehoerte, wird fuer sie aufgeloest. Neue Datei
  web/classes/shop_reopen.class.php, neuer Aufruf op=reopen in web/ajax/shop_orders.php.

2026-12-08 == mySeat v6.98.0 == amadeushi - http://github.com/amadeushi/myseat
- Kasse: wer Tag oder Uhrzeit waehlt, bestellt zur Wunschzeit. Bisher ging die
  Bestellung als "so schnell wie moeglich" raus, wenn der Punkt "Zu einer
  Wunschzeit" nicht angetippt war. In der Kurzansicht: "Uhrzeit waehlen".
- Kuechenmonitor und Kuechenbon: Abholungen zeigen immer die Uhrzeit gross,
  "Sofort"/"Wunschzeit" als Marke, nach einer Verschiebung die alte Zeit.
  "Verspaetet" erst, wenn die Abholzeit vorbei ist.
- Bestellmail bei "so schnell wie moeglich" erst beim Annehmen, mit der
  endgueltigen Zeit. Nach 5 Minuten ohne Annahme vorab eine Eingangsbestaetigung
  ohne Uhrzeit. Wunschzeiten und die Mail ans Restaurant gehen sofort raus.
- Abholzeit an den Gast: SMS beim Annehmen; bei "Zeit aendern" in der
  Disposition SMS und E-Mail. Die Disposition sagt, ob der Gast erreicht wurde.
  Das gilt auch fuer Lieferungen, dort ab 5 Minuten Unterschied.
- Absage (online, Chat): Mail und SMS an den Gast. Online bezahlte Betraege
  werden NICHT automatisch erstattet: der Gast liest, dass wir erstatten, das
  Restaurant bekommt "Bitte erstatten" per Mail, die Disposition zeigt es an.
  Geschenkgutscheine werden wie bisher von selbst gutgeschrieben.
- Statusseite: ab dem Losfahren "Bei dir gegen HH:MM" (Abfahrt plus Fahrzeit,
  mit Handy-Ortung aus der Position nachgerechnet, auf 5 Minuten gerundet, ohne
  Neuladen). Auch in der SMS und im Push "Unterwegs". Ist die Zusage vor der
  Abfahrt nicht mehr zu halten, steht dort jetzt plus Fahrzeit. Abholbereit:
  "Du kannst kommen". Kueche und Disposition behalten die zugesagte Zeit.
- Disposition: bei Lieferungen "so schnell wie moeglich" ist die passende Dauer
  nach Auslastung der Kueche als "empfohlen" markiert (dieselbe Rechnung wie an
  der Telefonkasse). Weit entfernte Wunschzeiten zaehlen nicht mehr als Last.

2026-12-08 == mySeat v6.97.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (beide Auswertungen unter Statistik): Zeitraeume "Heute", "Gestern" und "Vormonat" sowie eine Monatsauswahl (drei Jahre zurueck, bei Reservierungen auch drei Monate voraus). Ein ganzer Kalendermonat wird bei den Reservierungen mit dem ganzen Vormonat verglichen. Knopf "PDF-Bericht": oeffnet den Druckdialog des Browsers mit einem A4-Layout (Kopf mit Zeitraum und Filtern, ohne Menue und Bedienelemente, Diagramme und Karte), dort "Als PDF speichern"; der Dateiname wird vorgeschlagen. Keine neue Bibliothek. Neu: web/js/stats_report.js. Behoben: im Verlaufsdiagramm ragten die hoechsten Saeulen unter die Grundlinie.
 * Entfernt: die alte Monatsstatistik ("Klassische Monatsansicht", web/content/statistic.page.php) samt ihrer Abfragen in web/classes/db_queries.db.php und dem Diagramm-Aufbau in web/views/footer.html.php. Uebernommen in die Reservierungs-Auswertung: Jahresvergleich der Gaeste je Monat. Bewusst nicht uebernommen: die Liste der haeufigsten Gaeste mit Namen (Datenschutz; stattdessen neu/wiederkehrend), die Liste der Referer-Adressen (Herkunft der Buchungen), die Gastart (fast nur "PASS").
 * Farbschema der Auswertungen an das Backend angeglichen (DESIGN.md): Kerzengold statt Rot fuer Balken, Saeulen, Heatmap und Karte, Karten und Kennzahlen mit den Flaechen und Raendern des Themes, Karte im Nachtmodus wie auf der Fahrerseite, PDF-Bericht mit dunklerem Gold auf Weiss. Rot steht nur noch fuer No-Show, Storno und Verschlechterungen. Behoben: Balken eines Diagramms sind jetzt gleich lang skaliert, Zeitraum-Knoepfe brechen am Handy um.

2026-12-07 == mySeat v6.96.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Statistik > Reservierungs-Auswertung, ?p=3, jetzt die Standardansicht der Statistik): Live-Auswertung der Reservierungen fuer einen frei waehlbaren Zeitraum (Besuchsdatum; Naechste 14 Tage als Ausblick, 7/30/90 Tage, dieses Jahr, alles oder von-bis), gefiltert nach Buchungsweg (Online, Team, Import), bei mehreren Restaurants auch je Restaurant. Kennzahlen wie bei den gaengigen Reservierungssystemen, jeweils im Vergleich zum Vorzeitraum gleicher Laenge: Reservierungen, Gaeste, Gruppengroesse, No-Show-Quote, Stornoquote, ausgefallene Plaetze (Gaeste durch No-Show und Storno), Online-Anteil, Vorlauf und wiederkehrende Gaeste. Dazu: was aus den Reservierungen wurde (erschienen, bevorstehend, ohne erfassten Ausgang, No-Show, storniert, Warteliste), Gaeste je Tag/Woche, Wochentag, Uhrzeit, Wochentag-Uhrzeit-Matrix, Gruppengroesse, Vorlauf, Herkunft der Buchungen (Formular, eigene Website, Google, Team, Import), neue und wiederkehrende Gaeste, wann gebucht wird sowie No-Show- und Stornoquoten je Wochentag, Gruppengroesse und Buchungsweg. Neu: web/ajax/res_stats.php (nur lesend, Recht Page-Statistic; liefert je Reservierung eine anonyme Zeile, keine Namen, E-Mails oder Telefonnummern; E-Mail/Telefon dienen nur serverseitig dazu, Besuche eines Gastes zu zaehlen), web/content/statistic_res.page.php, web/js/res_stats.js; web/css/shop_stats.css (gemeinsam mit der Lieferdienst-Auswertung) und main_page.php (case 3) angepasst. Die bisherige Monatsansicht bleibt als "Klassische Monatsansicht" (?p=3&v=classic) erreichbar. Stammgaeste auch nach der Loeschfrist (neu: web/classes/guest_stats.class.php): Der taegliche Datenschutz-Job (cron/purge_reservation_data.php) haelt vor dem Loeschen von Name, E-Mail und Telefon nur die Besuchsnummer (1., 2., 3. Besuch), den Wiederkehr-Abstand (Tage seit dem letzten Besuch des Gastes, Spalte reservation_gap_days) und die Klasse des Referers (Website, Google, direkt oder das Quelle-Kuerzel aus dem Buchungslink ?quelle=..., Spalte reservation_ref_class, 32 Zeichen) an der Reservierung fest. Jedes Quelle-Kuerzel erscheint in der Herkunft der Buchungen als eigene Zeile (z. B. gbp = Google-Unternehmensprofil, qr, flyer, insta). Die Statistik zeigt daraus den Median des Wiederkehr-Abstands, den Anteil der Wiederkehrer binnen 90 Tagen und die Verteilung der Abstaende. Zum Zaehlen der Besuche ueber die Loeschfrist hinaus liegt je Gast ein pseudonymer Schluessel in einer eigenen Tabelle tp_stat_guests (HMAC-SHA256 der E-Mail bzw. Telefonnummer, gekuerzt; Geheimnis nur auf dem Server, nicht in der Datenbank; dazu Besuchszaehler, erster und letzter Besuch). Der Schluessel wird 24 Monate nach dem letzten Besuch geloescht (gs_prune) und kann auf Wunsch eines Gastes mit gs_forget(E-Mail, Telefon) sofort entfernt werden. Schlaegt das Festhalten fehl, wird trotzdem geloescht. Das Loeschen im Job betrifft jetzt genau die zuvor ermittelten Reservierungen. Neue Tabelle tp_stat_guests und neue Spalten reservation_visit_no, reservation_ref_class entstehen beim ersten Aufruf. Wirkt ab dem Einfuehrungstag: Besuche, deren Daten schon geloescht sind, bleiben "nicht erkennbar". Aenderung des Geheimnisses (feedbackCronKey) macht vorhandene Schluessel unbrauchbar. Hinweis: Reservierungen ohne erfassten Ausgang (weder erschienen noch No-Show) zaehlen nicht in die No-Show-Quote.

2026-12-07 == mySeat v6.95.1 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Reiter Feedback): Namen mit Umlauten erschienen als "M&uuml;ller" bzw. "M&amp;uuml;ller". Die Reservierungsformulare speichern Namen HTML-codiert, das Feedback uebernahm den Wert unveraendert und die Seite maskierte ihn ein zweites Mal. web/content/feedback.page.php macht die Codierung vor der Ausgabe einmal rueckgaengig und maskiert dann; das gilt auch fuer die 30 bestehenden Eintraege (von 2131), die Daten bleiben unveraendert. Die Mails waren nicht betroffen (bm_clean). Kommentare und Antworten enthalten keine solchen Codes.

2026-12-07 == mySeat v6.95.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Statistik > Lieferdienst-Auswertung, ?p=3&v=delivery): Live-Auswertung des Lieferdienstes fuer einen frei waehlbaren Zeitraum (7/30/90 Tage, dieses Jahr, alles oder von-bis), je nach Wunsch nur abgeschlossene oder alle gueltigen Bestellungen, gefiltert nach Art (Lieferung/Abholung) und Kanal (Lieferando, Eigener Shop, Uber Eats, Telefon ...). Zeigt Kennzahlen (Bestellungen, Umsatz, Durchschnitt, staerkster Wochentag und Stunde), die Kanaele im Vergleich, Bestellungen nach Wochentag, nach Tageszeit und als Wochentag-Uhrzeit-Matrix, den Verlauf je Tag (ab 93 Tagen je Woche) sowie eine Heatmap der Lieferadressen (Felder von 250 m, mit Liefergebieten) mit Tabellen je Liefergebiet und Postleitzahl. Neu: web/ajax/shop_stats.php (nur lesend, Recht Page-Statistic, liefert nur Zaehlwerte, keine Namen, Telefonnummern oder Adressen), web/content/statistic_delivery.page.php, web/js/shop_stats.js, web/css/shop_stats.css; main_page.php (case 3) und statistic.page.php (Reiter) verweisen darauf. Art und Kanal wechseln ohne neue Abfrage. Massgeblich ist der Zeitpunkt des Bestelleingangs (bei Lieferando-Importen der Zeitpunkt auf dem Beleg, sonst der Import).

2026-11-18 == mySeat v6.94.2 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Adressen mit zwei Treffern, Kasse und Shop): Bei "Am Ratsbauhof 7" fand die Adresssuche zwei Treffer, "Am Ratsbauhof 7A" und "Am Ratsbauhof 7" (beide 31134, gleiche Zone, gleiche Gebuehr), und fragte "Mehrere passende Adressen". Die Auswahl kam nie an: Kasse (web/js/orders_pos.js) und Gast-Checkout (order/checkout.js) uebernahmen bei der Wahl nur die Postleitzahl, die bei beiden gleich ist, und der Server (web/classes/shop.class.php shop_find_zone) fragte beim Neupruefen und beim Anlegen der Bestellung wieder dasselbe. Auch Gaeste im Shop konnten so an der Bestellung scheitern. Jetzt gewinnt der Treffer, der genau der getippten Adresse entspricht (Gross-/Kleinschreibung, Leerzeichen, Satzzeichen und ss/ß egal, shop_addr_key); gibt es genau einen, wird er ohne Rueckfrage genommen. Gibt es keinen genauen oder zwei genaue (gleiche Strasse in zwei PLZ), bleibt die Frage. Dazu uebernimmt die Auswahl jetzt auch die Strasse des Treffers ins Strassenfeld (Kasse, Checkout und Schnellpruefung auf der Menueseite order/shop.js), damit die naechste Pruefung eindeutig ist.

2026-11-18 == mySeat v6.94.1 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Zeus-Ride-Banner, order/shop.css): Auf dem Handy sass der Pixel-Titel "ZEUS RIDE" nur etwa 4 Pixel unter dem oberen Rahmen, fast an der Kante. Das Banner hat oben jetzt mehr Luft (16 statt 10 Pixel Innenabstand).

2026-11-18 == mySeat v6.94.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Bestellseite): kleines Zeus-Ride-Banner im Pixel-Miami-Stil (order/index.php), unter den Hinweisen und ueber der Suchleiste. Es zeigt einen Ausschnitt aus dem Spiel (Strasse von oben, Roller, Zeus-Muenzen) und den Titel in Pixelschrift, dazu den Text der Statusseite ("Fahr mit dem Lieferroller durch Hildesheim und sammle Zeus-Muenzen. Dafuer gibt es Rabatt auf deine naechste Bestellung.") und den Knopf "Jetzt fahren". Es erscheint nur, wenn Zeus Ride eingeschaltet ist (Einstellungen > Lieferservice > Zeus Ride). Der Link oeffnet das Spiel (ride.php) in einem neuen Tab, damit der Warenkorb bleibt; das Kreuz schliesst das Banner fuer den Besuch (sessionStorage "zr_x", keine Personendaten), beim naechsten Besuch ist es wieder da. Bilder: order/zeusride_szene.svg und order/zeusride_titel.svg (aus den Sprites und Farben von order/ride.js, ohne fremde Schrift und ohne externen Aufruf), Stil: order/shop.css (.zr-*). Keine Muenzzahlen und keine Gewinnchance im Text.

2026-11-17 == mySeat v6.93.0 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Reservierungs-Widget): Anfragen auf die Warteliste gingen verloren. War der gewuenschte Termin voll, zeigte das Widget "Du stehst auf der Warteliste", speicherte aber nichts und schickte keine Mail (api/business.class.php processBooking: der INSERT lief nur bei $waitlist != 1, so seit dem ersten Formular). Das Backend hatte die Tabelle "Warteliste" in der Tagesansicht und die Aktion "bestaetigen" laengst. Jetzt wird die Anfrage mit reservation_wait = 1 gespeichert (zaehlt nicht gegen die Kapazitaet, kein Tisch zugewiesen), steht in der Tagesansicht unter "Warteliste", der Betrieb bekommt eine Mail "Warteliste: ..." (an die Adresse in den Outlet-Einstellungen) und der Gast die Mail "Noch kein Tisch, aber du stehst auf der Warteliste" (neue Modi waitlist und freed in web/classes/booking_mail.class.php). Dieselbe Anfrage zweimal (gleiche E-Mail, Datum, Zeit, Personenzahl) legt keine zweite Zeile und keine zweite Mail an.
 * Neu: Bestaetigt der Betrieb eine Wartelisten-Buchung (web/ajax/modify_entry.php, Aktion ALW), bekommt der Gast bei einer Online-Anfrage die Mail "Es hat geklappt: ... ist ein Tisch frei geworden" (mit Anreise und Kalender-Datei, bei Handynummer auch die SMS), und die Buchung wird dem Tischplan zugewiesen. Ein zweiter Klick schickt keine zweite Mail. Bisher bekam der Gast hier gar nichts.
 * Geaendert (Texte, in Hamuns Stimme): Die Wartelisten-Seite im Widget (api/process_booking.php) versprach "wir schreiben dir, sobald ein Tisch frei wird". Jetzt: "Einen Tisch haben wir damit noch nicht fuer dich, und wir koennen nicht versprechen, dass einer frei wird. Sagt jemand ab, schreiben wir dir." Gleiche Ehrlichkeit in den Mails.
 * Geaendert (Abmelde-Seite api/cancel.php): Fuer eine Wartelisten-Zeile heisst die Seite "Du stehst auf der Warteliste" (vorher "Dein Tisch ist reserviert"), der Knopf "Von der Warteliste abmelden", die Bestaetigung "Du bist abgemeldet"; Kalender-Datei, Teilen, Speisekarte und Anreise entfallen, denn es gibt noch keinen Tisch. Reservierungen und Anfragen bleiben unveraendert.
 * Geaendert (Backend, Warteliste): Das gruene Haekchen zum Bestaetigen (web/includes/reservation_row_render.inc.php) ist bei jedem Wartelisten-Eintrag sichtbar, nicht mehr nur wenn rechnerisch Platz ist. Ist laut System kein Platz mehr, fragt es einmal "Laut System ist fuer diese Uhrzeit kein Platz mehr frei. Trotzdem bestaetigen?"; die Kapazitaet muss dafuer nicht mehr von Hand erhoeht werden.
 * Behoben (Backend-Buchungen auf der Warteliste): Legt das Team im Backend eine Reservierung an und der Slot ist voll, landet sie auf der Warteliste (reservation_wait = 1). Bisher bekam der Gast bei angehaktem "Bestaetigung senden" trotzdem "Dein Tisch ist reserviert" samt Bestaetigungs-SMS, obwohl nichts blockiert war. Jetzt (web/ajax/process_reservation.php, Hook-Modus held): Mail "Deine Reservierung ist aufgenommen, aber noch nicht fest", keine SMS, und im Backend die Meldung, was der Gast erfahren hat. Das Team bekommt die Mail "Warteliste: ...". Bestaetigen (Haken) schickt dem Gast die normale Bestaetigung (inkl. SMS), Ablehnen (rotes X in der Zeile oder Status "Storniert") die Absage, nach einer Nachfrage: im Fenster des roten X steht bei Wartelisten-Eintraegen mit E-Mail-Adresse das vorangekreuzte Haekchen "Gast per Mail ueber die Absage informieren" (web/ajax/modal.inc.php, custom.js), beim Status "Storniert" kommt eine Rueckfrage; ohne Zustimmung (notify=1) geht keine Mail raus, die Stornierung gilt trotzdem. Serien-Stornierungen ("alle") schicken keine Mail. Die Absage "Kein Tisch frei geworden: Suchen wir mit dir einen anderen Tag?" - fuer Online-Anfragen mit Warteliste-Wortlaut (wl_declined), fuer Backend-Buchungen mit "wir muessen deine Reservierung absagen" (bk_declined). Die Herkunft erkennt mySeat an reservation_booker_name = 'Contact Form' (Widget). Gaeste ohne E-Mail-Adresse bekommen nichts, wie bisher. Die Abmelde-Seite (api/cancel.php) spricht Backend-Gaeste mit "Reservierung zurueckziehen" an.
 * Behoben (Bewertungsanfrage): Eine Wartelisten-Zeile, die nie einen Tisch bekam, bekam nach dem Termin die Bewertungsanfrage "Wie war dein Besuch?" (web/classes/feedback.class.php fb_find_due_reservations las reservation_wait nicht). Die Erinnerung am Vortag (reminder.class.php) schloss Wartelisten-Zeilen schon aus.
 * Hinweis: Am 17.11.2026 gab es in der Datenbank keine einzige Wartelisten-Zeile (reservation_wait = 1), obwohl Gaeste sich meldeten. Anfragen von vor diesem Release sind nicht gespeichert und nicht wiederherstellbar.

2026-11-16 == mySeat v6.92.1 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben: Das Logo fehlte auf dem Reservierungsschild (web/reservation_bon.php) trotz der Korrektur aus v6.90.1 noch immer. Die Seite war in Ordnung (im Chrome-Druck erschien das Logo), also lag es am Druckweg des Geraets, und das Logo hing von mehreren Dingen ab: Download von der Website, weiss-auf-transparent, CSS-Filter, Canvas. Jetzt ist das Logo ein fertig schwarzes Bild auf weissem Grund von diesem Server (web/images/reservation-logo.png, 736 x 270 px, doppelte Druckaufloesung fuer 46 mm); Filter, Canvas und Download von der Website entfallen, es kann nichts mehr weiss auf weiss gedruckt werden. Laedt das Bild nicht, steht weiterhin der Name als Text. Geprueft: Chrome-PDF mit dem Bild (gleich scharf wie zuvor) und der echte Weg im versteckten Rahmen (Bild geladen, 46 mm breit, ohne Filter, Schild sichtbar im Druckmoment). Nicht geprueft: der Ausdruck auf dem echten Bondrucker.

2026-11-16 == mySeat v6.92.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Zeus Ride): Der Lieferbeleg der Disposition (web/bon.php, 72 mm, bei Lieferungen) druckt einen Block "ZEUS RIDE": was das Spiel ist (ohne Muenzzahlen: "Dafuer gibt es Rabatt auf deine naechste Bestellung."), ein QR-Code auf amds.at/ride, die Adresse und die Kleinschrift (einmal pro Person, Tage, Warenwert). Gebaut wie der Block "DIREKT BEI UNS" der Uber- und Lieferando-Belege (QR als SVG), neue Funktion shop_slip_ride_html in web/classes/shop_ride.class.php. Er erscheint nur, solange Zeus Ride eingeschaltet ist und der neue Schalter "Zeus Ride auf dem Lieferbeleg drucken" (ride_slip, Standard an) an ist; bei Abholungen nicht. Er steht unter dem Block der Plattform-Bestellungen, falls der auch gedruckt wird.
 * Neu (Statusseite): Solange eine Bestellung unterwegs ist (eingegangen bis unterwegs), zeigt die Statusseite (order/status.php) den Hinweis "Waehrend du wartest": Zeus Ride mit Knopf, der in einem neuen Tab oeffnet, damit die Statusseite mit der Karte offen bleibt. Nur wenn Zeus Ride an ist.
 * amadeus.delivery (nicht Teil von mySeat): neuer Abschnitt "Zeus Ride" auf der Startseite und Eintrag "Zeus Ride" in der Fusszeile aller Seiten, beide fuehren auf https://amds.at/ride.

2026-11-16 == mySeat v6.91.1 == amadeushi - http://github.com/amadeushi/myseat

 * Geaendert (Zeus Ride): Ein gewonnener Gutschein bleibt sichtbar. Der Code steht mit Knopf "Kopieren", Rabatt, Warenwert und Ablaufdatum dauerhaft unter dem Spiel, im Startbild und in jedem Ende-Bild, damit ihn der Gast von Hand im Shop einfuegen kann (bisher stand nach dem Gewinn nur "Du hast deinen Gutschein schon"). Der Server merkt den Code in der Sitzung, solange der Gutschein gilt und nicht eingeloest ist (shop_ride_state, Feld have); der Browser merkt Code, Prozent, Warenwert und Datum im Eintrag amadeusPromoCode (die Kasse liest davon nur den Code). Neu im Ende-Bild: "Von diesem Anschluss gibt es keinen weiteren Gutschein.", wenn die Grenze der Adresse erreicht ist. Die Leinwand laesst jetzt Platz fuer alles unter dem Spiel (Gutscheinzeile, Leiste, Musikzeile).

2026-11-16 == mySeat v6.91.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Zeus Ride, ein kleines Pixelspiel auf einer eigenen Seite (order/ride.php, das Spiel in order/ride.js, die Gestaltung in order/ride.css). Der Gast faehrt mit dem Lieferroller durch Hildesheim (Marktplatz mit Rathaus und Rolandbrunnen, Dom mit Rosenstock, St. Michaelis, St. Andreas), sammelt Zeus-Muenzen (der Kopf der Dogge), holt Schnitzel (Leben) und Boosts (Blitz-Turbo, Magnet, Zeus-Schild) und hat einen Lebensbalken. Musik: "Midnight Drive" von congusbongus (CC0), in order/ride_music/ mit Beleg (LIZENZ.txt); ein Knopf schaltet den Ton aus (nur im Arbeitsspeicher gemerkt). Der Link kommt von den Websites und einem QR-Code (Kurzlink amds.at/ride).
 * Neu (Gutschein): Drei Stufen nach den gesammelten Muenzen (von 79): Trostpreis ab 20 Muenzen 5 %, Gutschein ab 50 Muenzen 10 %, Highscore ab 70 Muenzen 20 %; es zaehlt die hoechste erreichte Stufe. Der Gutschein ist ein persoenlicher Code ZEUS-XXXX (Notiz "Zeus Ride"), einmal einloesbar, 7 Tage gueltig, ab 15 EUR Warenwert; die Kasse traegt ihn von selbst ein (localStorage amadeusPromoCode). Die Grenzen teilt das Spiel mit den Minispielen: drei Gutscheine je Adresse und Zeitraum (tp_shop_card_plays, game 'ride'), einer je Besuch. Neue Klasse web/classes/shop_ride.class.php; Ablauf: ride_start (api.php) gibt eine einmalige Laufnummer (Sitzung), ride_finish prueft Laufnummer, Spielzeit (mindestens 30 Sekunden nach der Serveruhr) und Muenzzahl (hoechstens 79) und macht den Gutschein. Ganz faelschungssicher ist ein Spiel im Browser nicht; der Schaden bleibt durch diese Grenzen klein. Im Spiel steht nirgends etwas ueber Zufall oder Gewinnchance.
 * Neu (Einstellungen): Einstellungen > Lieferservice > Zeus Ride: ein/aus (Standard AUS), die drei Stufen (Muenzen und Prozent; 0 % schaltet eine Stufe aus), Warenwert, Gueltigkeit in Tagen, Zaehler je Stufe. Die Gutscheine von Zeus Ride stehen nicht in der Gutscheinliste; nicht eingeloeste raeumt die taegliche Pflege 30 Tage nach ihrem Ablauf weg (zusammen mit denen der Minispiele).
 * Hinweis: Vor dem Einschalten braucht die Datenschutzerklaerung der Website den Absatz "Zeus Ride" (Laufnummer in der Sitzung, gekuerzter Pruefwert der Adresse, Code im localStorage), und der Kurzlink amds.at/ride muss auf https://app.amds.at/order/ride.php zeigen.

2026-11-15 == mySeat v6.90.1 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben: Das Reservierungsschild (web/reservation_bon.php, Bon-Drucker, 72 mm) druckte das Logo in der Kopfzeile nicht mehr. Das Logo der Website ist weiss auf transparent; damit es auf Papier schwarz erscheint, wurde es bisher nur per CSS-Filter (filter: brightness(0)) geschwaerzt. Wendet der Druckweg diesen Filter nicht an (ein Thermodrucker druckt Weiss als Nichts, zum Beispiel nach einem Browser- oder Treiber-Update), steht dort ein weisses Logo auf weissem Papier. Jetzt zeichnet die Seite das Logo vor dem Druck selbst schwarz in ein Canvas (blackLogos: Logo zeichnen, dann mit "source-in" schwarz fuellen) und ersetzt das Bild dadurch; das Bild ist damit schwarz, unabhaengig davon, was der Drucker mit Filtern macht. Es werden keine Pixel gelesen, deshalb braucht es keine CORS-Freigabe der Website. Laedt das Logo nicht, bleibt der Name als Text (wie bisher); die CSS-Regel bleibt als zweite Absicherung stehen. Geprueft mit dem echten Logo: ohne Filter leer, nach der Umwandlung schwarz und scharf.

2026-11-15 == mySeat v6.90.0 == amadeushi - http://github.com/amadeushi/myseat

 * Geaendert (Minispiel, Datenschutz): Die Zeit bis zum Angebot ("Das Spiel erscheint nach", cardgame_after) wird nicht mehr im Browser gespeichert. Bisher stand der Besuchsbeginn als amadeusVisitT0 im sessionStorage; das war fuer die Funktion nicht erforderlich (Paragraph 25 TDDDG), weil es vor der Entscheidung des Gastes zum Spielen geschah. Jetzt zaehlt cardgame.js die Sekunden nur in einer Variable im Arbeitsspeicher der geoeffneten Seite, und nur, solange der Tab sichtbar ist. Folgen: Es wird nichts mehr im Browser abgelegt, ein Tab, der stundenlang im Hintergrund lag, bringt keine Zeit mit (das Spiel erscheint nicht sofort bei der Rueckkehr, sondern nach der eingestellten Zeit sichtbarer Anschauzeit), und ein Neuladen der Seite oder der Weg ueber die Kasse beginnt die Zaehlung von vorn. Gespeichert bleiben nur localStorage amadeusCardGame (gespielt oder abgelehnt) und amadeusPromoCode. Der Datenschutz-Absatz "Minispiel" auf amadeus-hildesheim.de nennt jetzt die Anfrage vorab (der Server rechnet die Adresse kurz in den Pruefwert um, ohne zu speichern), den Hinweis auf "abgelehnt" und keinen sessionStorage mehr.

2026-11-15 == mySeat v6.89.1 == amadeushi - http://github.com/amadeushi/myseat

 * Geaendert (Kasse): Der Hinweis zur Handynummer steht jetzt direkt unter dem Telefonfeld (vorher als eigener Absatz unter dem ganzen Raster, also unter dem Feld "Anmerkung") und ist ein Satz: "Keine Handynummer erkannt: Du bekommst keine SMS zur Bestellung." Neue Regel .co-f .co-hint in order/shop.css (kleinere Schrift, kein oberer Abstand).

2026-11-15 == mySeat v6.89.0 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben: Eine deutsche Handynummer ohne die fuehrende 0 ("151 2345678", "176 12345678") und ohne "+" ("49 151 2345678", "491512345678") wurde bisher nicht als Mobilnummer erkannt (sms_normalize_phone gab null zurueck). Folge: Die Bestell-SMS ("unterwegs", "abholbereit"), die SMS "Stempelkarte voll", die Erinnerung zur Reservierung und die Anmeldung im Kundenkonto per SMS gingen an diese Gaeste nicht; die Bestellung selbst wurde angenommen. Jetzt wird die Nummer als +49 15x/16x/17x erkannt (Vorwahl 15, 16 oder 17 plus 8 bis 9 Ziffern). Festnetznummern ("5121 123456") und oesterreichische Nummern ohne 0 bleiben weiter abgelehnt, weil sie sich ohne 0 nicht sicher von einer deutschen Nummer unterscheiden lassen. Alle bisherigen Schreibweisen ergeben dasselbe wie vorher. Stempelkarte und Gutscheine erkannten den Gast schon vorher an den letzten neun Ziffern und aendern sich nicht.
 * Neu: Hinweis in der Kasse unter den Feldern "Deine Daten". Sobald die Nummer eingegeben ist und das Feld verlassen wird, prueft die Kasse sie mit derselben Regel wie der Server. Wird sie nicht als Handynummer erkannt, steht dort: "Das erkennen wir nicht als Handynummer, du bekommst dann keine SMS zu deiner Bestellung. Bestellen kannst du trotzdem." Der Hinweis sperrt nichts, verschwindet, sobald die Nummer passt, und erscheint nur, wenn SMS eingeschaltet sind und die Bestell-SMS (sms_orders) aktiv ist (Attribut data-sms-cc am body, enthaelt die Landesvorwahl der SMS-Einstellung, leer = kein Hinweis).

2026-11-14 == mySeat v6.88.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: zwei weitere Minispiele neben dem Kartenspiel, die denselben Gutschein freischalten (10 %, einmal einloesbar, gleiche Begrenzungen: ein Spiel pro Besuch, 3 Spiele pro Anschluss und Gueltigkeitszeitraum): ein RAD und ein RUBBELLOS. Alle drei sehen nach vier Versuchen aus, beim dritten kommt der Gutschein, der vierte findet nie statt; erst beim dritten Schritt wird der Gutschein angelegt (der Server wird vorher nicht gefragt, wer vorher aufhoert, hat nichts verbraucht).
 * Rad (order/cardgame_wheel.js): acht Felder (vier "10 %", vier Motive), vier Marken darunter, "bis zu vier Drehungen". Drehung 1 und 2 bleiben auf einem Motivfeld (nie zweimal auf demselben), die dritte auf einem "10 %"-Feld; die vierte Marke wird abgedunkelt. Mit "Bewegung reduzieren" dreht es sich nicht.
 * Rubbellos (order/cardgame_scratch.js): vier Rubbelfelder im 2x2-Raster wie die vier Karten; nacheinander drei frei rubbeln (ein angefangenes Feld erst fertig), unter den ersten beiden ein Motiv, unter dem dritten "10 % Gutschein", das vierte bleibt zugedeckt. "Alles aufdecken" deckt das naechste Feld auf (Tastatur, Sprachsteuerung).
 * Aufbau: order/cardgame.js ist jetzt die Huelle (Zeitpunkt, Hinweis, Dialog, Ergebnis mit Code, Anfrage an den Server); jedes Spiel ist eine eigene Datei (cardgame_cards.js, cardgame_wheel.js, cardgame_scratch.js), die nur geladen wird, wenn sie dran ist. Die Version der Spiel-Dateien kommt als data-v am Skript-Tag der Seite.
 * Zufall: Pro Besuch gibt es genau ein Spiel; welches, entscheidet der Zufall unter den eingeschalteten (gleich verteilt, fuer den ganzen Besuch dasselbe, Sitzung). Einstellungen > Lieferservice > Minispiel: "Karten", "Rad", "Rubbellos" einzeln schaltbar; STANDARD: alle drei an (cardgame_g_cards / _wheel / _scratch), das Minispiel selbst bleibt ueber "Minispiel anbieten" (cardgame_on) geschaltet. Keiner an = die Karten.
 * Statistik: die Tabelle tp_shop_card_plays hat eine neue Spalte "game" (cards, wheel, scratch; aeltere Zeilen = cards, wird beim ersten Aufruf angelegt); die Einstellungsseite zeigt je Spiel, wie oft es gespielt und eingeloest wurde (letzte 90 Tage).
 * Hilfetexte zum Spiel auf der Einstellungsseite berichtigt (die Regel "ein Gutschein pro Person" gilt seit v6.85.0 nicht mehr).

2026-11-14 == mySeat v6.87.0 == amadeushi - http://github.com/amadeushi/myseat

 * Kartenspiel: neues Aufdecken der Karten (order/cardgame.css), nach dem Vorbild eines Card-Draw-Videos: Flip in 0,3 s mit kleinem Bogen, Squash beim Aufsetzen (kurz breiter und flacher, dann zurueck), ein Ring um die Karte, der waechst und ausblendet (Edge Glow), und ein Glanz, der ueber die Karte laeuft; bei der dritten Karte (dem Gutschein) staerker, dazu Strahlen und Funken. Alles nur transform und opacity. Mit "Bewegung reduzieren" entfallen die neuen Effekte, die Karte wechselt nur ruhig.
 * Kartenspiel: "Treffer!" und der Code erscheinen erst nach etwa 0,8 s, wenn die Karte gelandet ist und geglaenzt hat (mit "Bewegung reduzieren" sofort).
 * Kartenspiel: die ersten beiden Karten zeigen bei jedem Spiel zwei verschiedene Motive aus einem Pool von sieben (Blitz, Schnitzel, Pizza, Zitrone, Stern, Flamme, Krone), zufaellig im Browser gewaehlt, nur Dekoration; die dritte Karte ist immer der Gutschein. Es kommt nie zweimal Schnitzel vor.
 * Das Schnitzel ist die Zeichnung des Schnitzel-Konfigurators (order/schnitzel.js) in den drei Sorten der Karte: Sambalschnitzel, Jaegerschnitzel, Schnitzel Toskana, jeweils mit Zitrone. Das Bild steckt als fester Text in cardgame.js (gemeinsames Schnitzel plus eine Soßen-Schicht je Sorte); aendert sich der Konfigurator, muss es neu erzeugt werden.

2026-11-14 == mySeat v6.86.0 == amadeushi - http://github.com/amadeushi/myseat

 * Umbau der Messung "Dauer bis zur Bestellung" (v6.85.0) auf den Server, datenschutzfreundlich: Im Browser des Gastes wird dafuer nichts mehr gespeichert oder gelesen (sessionStorage amadeusVisitT0 / amadeusCartT0 und das Mitsenden von visit_s / cart_s mit der Bestellung sind entfernt; der eigene Timer des Kartenspiels in cardgame.js bleibt).
 * Neu (web/classes/shop_visit.class.php): Der Server merkt sich in der Sitzung die Zeit des ersten Aufrufs der Bestellseite oder Kasse (shop_visit_touch) und des ersten Warenkorb-Aufrufs mit mindestens einem Artikel (op=offers). Beim Absenden einer echten Bestellung (nicht Test, nicht Mitarbeiter) zaehlt er die Sekunden in eine Tabelle mit Zeitfaechern (tp_shop_visit_buckets: Tag, Art, Fach zu 15 Sekunden, Anzahl; wird beim ersten Aufruf angelegt). Kein Bezug zu Bestellung, Gast oder Adresse; Zeilen aelter als 120 Tage werden taeglich geloescht. Besuche unter 3 Sekunden oder ueber 4 Stunden zaehlen nicht, nach 30 Minuten Pause beginnt ein neuer Besuch.
 * Einstellungen > Lieferservice > Kartenspiel: "ein Viertel nach hoechstens ..., die Haelfte nach ..., drei Viertel ..., neun Zehntel ..." (Ende des Zeitfachs, "mehr als 20 Min." darueber), einmal vom ersten Aufruf und einmal vom ersten Artikel an, letzte 30 Tage, ab 5 Bestellungen.
 * Die in v6.85.0 angelegten Spalten visit_s und cart_s in tp_shop_orders werden nicht mehr angelegt oder befuellt; auf dem Server bleiben sie leer bestehen (koennen von Hand entfernt werden).
 * Noch offen: der Datenschutz-Zusatz zur Dauer bis zur Bestellung auf der Website (Text steht zur Freigabe aus).

2026-11-13 == mySeat v6.85.0 == amadeushi - http://github.com/amadeushi/myseat

 * Kartenspiel: Wer im Spiel einen Gutschein gewinnt, kann ihn auch einloesen. Die Regel "ein Gutschein aus dem Kartenspiel pro Gast" an der Kasse (shop_coupon_check) ist entfallen, der Code bleibt einmal nutzbar. Wie oft jemand spielen kann, begrenzt weiter das Spiel selbst (einmal pro Sitzung, 3 Spiele pro Anschluss und Gueltigkeitszeitraum).
 * Neu (Messung, nur Statistik): Wie lange Gaeste bis zur Bestellung brauchen. Der Shop merkt sich pro Tab (sessionStorage amadeusVisitT0 / amadeusCartT0) den ersten Aufruf und den ersten Artikel im Warenkorb; die Kasse schickt daraus zwei Zahlen in Sekunden mit der Bestellung mit (Spalten visit_s und cart_s in tp_shop_orders, werden beim ersten Aufruf angelegt; nur 0 bis 4 Stunden werden gespeichert, sonst NULL). Nach der Bestellung werden die Zeitpunkte geloescht.
 * Einstellungen > Lieferservice > Kartenspiel zeigt dazu (letzte 30 Tage, ab 5 Bestellungen): ein Viertel / die Haelfte / drei Viertel / neun Zehntel der Bestellungen waren nach so vielen Sekunden abgeschickt (shop_visit_stats), einmal vom ersten Aufruf und einmal vom ersten Artikel an. Daran laesst sich "Das Spiel erscheint nach" festlegen.
 * Noch offen: ein Satz zur Besuchsdauer im Datenschutz (Text steht zur Freigabe aus).

2026-11-09 == mySeat v6.84.0 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Stempelkarte nach dem Zusammenfuehren zweier Kunden): Die Stempel eines Kunden lagen nach dem Zusammenfuehren (und bei Stempeln von Hand vor dem Konto) auf anderen Schluesseln als die des Kontos. Die Pruefung "Karte voll" und der Shop zaehlten nur die Schluessel des Kontos, eine Karte mit 5 Stempeln wurde nie zum Gutschein (Fall Dittmer, die Daten sind von Hand repariert).
 * Jetzt: Beim Zusammenfuehren, beim Gutschreiben von Hand und beim Abschluss einer Bestellung mit Konto werden alle offenen Stempel derselben Person auf die Schluessel des Kontos gelegt (shop_cust_gather_stamps), bevor die Karte geprueft wird. Ist die Karte danach voll, wird der Gutschein ausgestellt und der Gast per Mail benachrichtigt; das Backend sagt es in der Bestaetigung. Stempel, die schon zu einem Gutschein gehoeren, bleiben unveraendert, Stempel fremder Personen werden nie verschoben.
 * Neu im Konto des Gastes (Reiter "Stempel"): "Deine Stempel im Einzelnen" mit Datum, Herkunft (Bestellung / von uns gutgeschrieben) und Warenwert; nach dem Gutschein steht "Daraus ist dein Gutschein entstanden" mit den Stempeln, bis er eingeloest ist.
 * Hinweistext beim Zusammenfuehren im Kundenbereich angepasst (die Stempel bleiben nicht mehr, wie sie sind). Keine Aenderung an der Datenbank.

2026-11-09 == mySeat v6.83.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Bestellseite, AUS bis zum Einschalten): "Kartenspiel". Ein Gast ohne Kundenkonto, der eine Weile im Shop ist (Standard 60 Sekunden), ohne zu bestellen, sieht unten einen kleinen Hinweis "Kleines Spiel gefällig? Such dir drei Karten aus." (Spielen / Nein danke). Beim Spielen erscheinen vier verdeckte Karten, drei werden nacheinander aufgedeckt (Blitz, Schnitzel), die dritte zeigt den Gutschein: "Treffer! 10 % Rabatt auf deine nächste Bestellung" mit persönlichem Code (KARTE-XXXX). Wer "Nein danke" oder Schließen wählt, sieht das Spiel 14 Tage nicht wieder. Der Code wird im Browser gemerkt (amadeusPromoCode wie beim QR-Code) und an der Kasse von selbst eingetragen. Die Karten drehen sich per CSS; bei "reduzierte Bewegung" blenden sie nur um. Im Text steht nirgends etwas über Zufall oder Gewinnchance, jeder, der spielt, bekommt den Gutschein.
 * Regeln (alle vom Server): Jedes Spiel macht einen eigenen Gutschein in der Gutscheintabelle (Vermerk "Kartenspiel", 10 %, ab 15 € Warenwert, einmal einlösbar, 7 Tage gültig; Standardwerte, einstellbar). Gäste mit Konto bekommen das Spiel nicht (sie haben die Stempelkarte). Pro Browser-Sitzung einmal, von derselben Adresse aus höchstens drei Spiele in der Gültigkeitsdauer (gekürzter Hash der IP in der neuen Tabelle tp_shop_card_plays), und eine Person (Telefonnummer oder E-Mail) kann insgesamt nur einen Gutschein aus dem Spiel einlösen, egal welchen Code sie hat (shop_coupon_check). Einmal am Tag werden nicht eingelöste Spiel-Gutscheine 30 Tage nach Ablauf und die Spielzeilen nach 90 Tagen gelöscht (shop_card_gc). Die Gutscheine des Spiels erscheinen nicht in der Gutscheinliste des Inhabers (shop_me_coupons), die Einstellungsseite zeigt, wie viele gespielt und eingelöst wurden.
 * Einstellungen > Lieferservice > "Kartenspiel": Schalter, Gutschein in %, Warenwert, Gültigkeit in Tagen, Sekunden bis zum Angebot. Neue Dateien: web/classes/shop_cardgame.class.php, order/cardgame.js, order/cardgame.css (nur eingebunden, wenn das Spiel an ist und der Gast kein Konto hat); order/api.php op=card_state (GET) und op=card_play (POST). Der Datenschutz der Website (Abschnitt 6, "Kartenspiel") beschreibt das Spiel und den Browser-Speicher (localStorage, sessionStorage). Lokal getestet: 23 Prüfungen der Server-Logik plus das Spiel am Handy-Format bis zum eingetragenen Gutschein an der Kasse; nicht gesehen: das Spiel auf einem echten Handy und das Backend im eingeloggten Zustand.

2026-11-09 == mySeat v6.82.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Kassenseite der Bestellseite, AUS bis zum Einschalten): "Zugabe an der Kasse". Auf der Kassenseite, direkt über der Bezahlung, wird dem Gast einmal ein Extra zum eigenen Preis angeboten (zum Beispiel Mini-Tiramisu im Glas oder eine kleine Cola). Ein Tipp auf "Für 2,90 € dazu" legt es in die Bestellung, ein zweiter Tipp nimmt es wieder heraus; die Zugabe steht als eigene Zeile in der Zusammenfassung und im Gesamtbetrag. Bezahlt wird sie mit der Bestellung (Mollie, bar oder Karte bei Lieferung), eine nachträgliche Änderung der Zahlung braucht es nicht.
 * Gebaut, damit niemand etwas zurückhält, um es später billiger zu bekommen: Eine Zugabe ist ein eigenes, kleineres Gericht (Mini-Portion, kleine Größe), das im Menü-Editor als "Zugabe an der Kasse" (Dessert, Getränk oder Snack) markiert wird. Es steht nicht in der Speisekarte, in den Vorschlägen "Noch etwas dazu?", im Chat oder an der Kasse; das gleiche Gericht der Speisekarte behält seinen Preis, und es gibt nie einen durchgestrichenen Preis oder ein Prozentzeichen. Angeboten wird nur eine Art, die der Warenkorb noch nicht hat (ein Dessert im Warenkorb oder als Gratis-Extra: dann ein Getränk statt eines zweiten Desserts), ab einem einstellbaren Warenwert (Standard 18 €), einmal pro Bestellung. Welche Zugabe es ist, wechselt von Tag zu Tag (feste Rotation über die passenden Zugaben, am selben Tag sieht derselbe Warenkorb dieselbe Zugabe), heute ausverkaufte werden übersprungen.
 * Der Server entscheidet: Eine Bestellung nimmt nur die Zugabe an, die er für diesen Warenkorb in diesem Moment selbst auswählen würde; jede andere (ein anderes Gericht, die falsche Art, unter dem Warenwert, Angebot ausgeschaltet) wird mit einer Meldung abgelehnt, der Preis kommt immer aus dem Menü. Die Zugabe zählt nicht für Mindestbestellwert, Gutschein-Prozente, Gratis-Extra-Schwelle, Stempelwert und Trinkgeld; sie wird als Zeile ohne Produkt-ID mit dem Vermerk "Zugabe an der Kasse" gespeichert (zählt nicht als verkauftes Gericht, "Nochmal bestellen" legt sie nie zum Sonderpreis in einen späteren Warenkorb).
 * Einstellungen > Lieferservice > "Zugabe an der Kasse": Schalter und Warenwert. Im Menü-Editor: Auswahl "Zugabe an der Kasse" je Gericht (eine Zugabe braucht einen Preis und hat keine Varianten und Zubehörgruppen; sie ist nie ein Bestseller). Neue Spalte tp_shop_products.addon, neue Einstellungen addon_on (aus) und addon_min (18 €). Neue API-Operation order/api.php op=addon. Lokal getestet: 27 Prüfungen der Server-Logik und die Kassenseite am Handy-Format; das Angebot auf einem echten Handy und das Backend (Menü-Editor, Einstellungen) im eingeloggten Zustand sind nicht gesehen.

2026-11-08 == mySeat v6.81.0 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Bestellseite, Code aus dem QR-Code): Der Hinweis "Dein Code ... ist gemerkt" (v6.78.0) war als Band direkt vor die Speisekarte gesetzt worden. Dort liegt sie im Raster aus Kategorien, Karte und Warenkorb; das Band wurde zu einer eigenen Spalte, verschob das ganze Layout und stand mitten auf der Seite. Jetzt erscheint derselbe Satz als kurze Einblendung (toast) unten am Rand, 4,5 Sekunden lang, nach 0,7 Sekunden Wartezeit: fest positioniert, nichts verschiebt sich. Gemessen: Karte, Kategorien und Warenkorb haben mit und ohne ?code= dieselben Maße. toast() kann dafür eine eigene Anzeigedauer bekommen (dritter Parameter).

2026-11-08 == mySeat v6.80.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Bestellungen, Seite 9): Jede Bestellung der Tagesliste hat ein Druck-Symbol (links neben dem Knopf für den nächsten Schritt), auch abgeschlossene, stornierte und fehlgeschlagene Bestellungen eines früheren Tages (Datum mit den Pfeilen oben wählen, Filter "Abgeschlossen"). Es druckt den Lieferzettel über die Browser-Version web/bon.php (MonitorPrint.slip(id, true)), also genau den Bon, den auch das Druck-Symbol der Disposition druckt und der zum Gast geht; bei Uber-Eats- und Lieferando-Bestellungen mit dem Werbeblock "Direkt bestellen", solange der eingeschaltet ist. Das Brett der Disposition zeigt nur laufende Bestellungen, dort gab es für alte Bons keinen Weg. Die letzte Spalte der Zeile ist breiter geworden (minmax(130px, max-content)), damit Druck- und Status-Knopf nebeneinander passen. Der Nachdruck ist nicht als solcher gekennzeichnet (wie in der Disposition).

2026-11-08 == mySeat v6.79.0 == amadeushi - http://github.com/amadeushi/myseat

 * Korrigiert ("Direkt bestellen", Bon): Der Werbeblock von v6.78.0 stand auf dem Küchenbon des Pi-Druckers (ESC/POS). Der Bon, den die Disposition druckt und der zum Gast geht, ist aber die Browser-Version (web/bon.php, 72 mm, Chrome mit --kiosk-printing); nur der Küchenmonitor schickt an den Pi. Der Block steht jetzt dort, als HTML: schwarzer Balken "DIREKT BEI UNS", "10 %" groß, Code im Rahmen, "amadeus.delivery - Code im Warenkorb eintragen", QR-Code als SVG (eigener Encoder qrcode.class.php, auf jedem Drucker scharf, keine Einstellung nötig), darunter das Kleingedruckte aus dem Gutschein (einmal pro Person, ab 15 €, bis 31.01.2027; es gehört zum Code), dann die Stempelkarte als ein fortlaufender Satz mit Beispiel ("Bestellst du fünfmal, zum Beispiel für zusammen 120 €, bekommst du 12 € als Gutschein: 10 % von allem, was du bestellt hast"; mit Konto; der ausgefüllte Kreis zeigt "10 %", die einzige Zahl, die immer gilt) und "Hamun und Zeus", nur beim Lieferzettel (full) von Uber-Eats- und Lieferando-Bestellungen und nur, solange der Gutschein angelegt und aktiv ist (shop_slip_promo_html). Aus dem ESC/POS-Bon (escpos.class.php) ist der Block samt QR-Befehl und der Einstellung promo_qr wieder entfernt: der Küchenbon ist wie vor v6.78.0. Der Schalter im Backend (Einstellungen > Lieferservice > Direkt bestellen) und die Karte auf der Statusseite sind unverändert.

2026-11-08 == mySeat v6.78.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Uber Eats und Lieferando, "Direkt bestellen"): Auf dem Bon (Lieferzettel, "full") von Bestellungen der beiden Plattformen steht unter der Zahlart ein Block: schwarzer Balken "DIREKT BEI UNS", groß "10 %" auf die erste Bestellung, der Code der Plattform (ZEUS10-U für Uber Eats, ZEUS10-L für Lieferando, damit man sieht, woher die Bestellung kam), "amadeus.delivery - Code im Warenkorb eintragen", ein QR-Code (Epson TM-m30II; Einstellung promo_qr, auf anderen Druckern ausschalten), die Stempelkarte in zwei Sätzen mit Beispiel (fünfmal für zusammen 120 € ergibt 12 € Gutschein, mit Konto) und das Kleingedruckte (einmal pro Person, ab 15 €, bis 31.01.2027, aus dem Gutschein gelesen), gezeichnet "Hamun und Zeus". Der Küchenbon (nicht "full") und eigene Bestellungen bleiben unverändert; "--- ENDE ---" bleibt die letzte Zeile.
 * Neu: Der Block erscheint nur, solange der Gutschein zum Code angelegt, aktiv, nicht abgelaufen und nicht aufgebraucht ist (shop_promo_for_source). Schalter im Backend: Einstellungen > Lieferservice > "Direkt bestellen (Werbung auf dem Bon)": "Einschalten" legt beim ersten Mal die beiden Gutscheine an (10 %, Mindestwarenwert 15 €, kein Höchstrabatt, einmal pro Person, bis 31.01.2027; Werte in den Einstellungen promo_percent, promo_min_cents, promo_until), "Ausschalten" deaktiviert sie; zeigt je Code an/aus und wie oft benutzt. Ohne Einschalten ändert sich nichts.
 * Neu: Auf der Statusseite einer Uber-Eats-Bestellung erscheint, sobald die Bestellung fertig, unterwegs oder geliefert ist (nicht vorher), die Karte "Beim nächsten Mal direkt bei uns" mit Code, Knopf "Kopieren" und "Direkt bestellen".
 * Neu: Die Bestellseite nimmt "?code=" an (order/?code=ZEUS10-U, das ist der QR-Code): Der Code wird in localStorage gemerkt (60 Tage), die Seite sagt "Dein Code ZEUS10-U ist gemerkt. Wir tragen ihn in der Kasse für dich ein.", die Kasse trägt ihn bei gefülltem Warenkorb leise ein (keine Fehlermeldung, wenn er nicht passt, etwa unter 15 € oder schon benutzt); mit der Bestellung ist der gemerkte Code verbraucht. Vorher ging nur "checkout.php?code=" mit gefülltem Warenkorb.

2026-11-08 == mySeat v6.77.0 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Reservierungs-Widget, Ruhetage): Im Kalender waren einzelne Ruhetage (Tagesdetails > Ruhetag) nur für das laufende Kalenderjahr gesperrt; ein für Januar eingetragener Ruhetag war ab dem 1.1. im Kalender trotzdem wählbar. Jetzt gelten die nächsten 13 Monate. Auch die festen Ruhetage der Woche und die online gesperrten Tage wurden nur 6 Monate im Voraus gesperrt, der Kalender erlaubt aber 12; jetzt ebenfalls 13 Monate. Die Tagesschleife rechnet mit Kalendertagen statt mit 86400 Sekunden (Zeitumstellung).
 * Neu: Ist das gewählte Datum ein Ruhetag (zum Beispiel heute), bleibt es wie gewählt stehen und zeigt weiter "An diesem Tag haben wir geschlossen". Darunter steht jetzt ein Knopf "Nächster freier Tag: Freitag, 6.11.", den der Gast selbst anklickt. Es wird bewusst nicht automatisch auf den nächsten Tag gesprungen: Wer für einen bestimmten Tag gekommen ist, soll nicht unbemerkt für einen anderen buchen.

2026-11-08 == mySeat v6.76.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Küchendrucker, Nachvollziehbarkeit): Zu jedem Bon speichert der Server jetzt in tp_shop_print_jobs, was er an den Druck-Agenten übergeben hat: Positionen (pos_n), Stückzahl (pcs_n), einen kurzen Hash der gesendeten Bytes (data_sha) und einen Hash der Gerichte der Bestellung (order_hash: Titel, Menge, Variante, Optionen, Notiz). Der Agent meldet beim Fertigmelden den Hash der empfangenen Bytes (agent_sha); weichen beide ab, steht eine Zeile im Fehlerprotokoll. Damit lässt sich bei einem Bon mit fehlender Position später trennen: fehlte sie schon in der Bestellung (order_hash der Aufträge vergleichen), ging sie unterwegs verloren (data_sha gegen agent_sha) oder erst auf dem Papier. Neue Spalten werden beim ersten Aufruf angelegt.
 * Neu (Pi, tools/kitchen-pi/print-agent.py): Der Agent hebt jetzt die letzten 500 statt 40 Bons auf (gut 1 KB je Bon) und schreibt je Bon eine Zeile "Bon erhalten ...": Positionsnummern lückenlos?, Kontrollzeile, ist "--- ENDE ---" da? Der Pi speichert sein Journal jetzt dauerhaft (/etc/systemd/journald.conf.d/50-persistent.conf, höchstens 100 MB); bisher war es nur im Arbeitsspeicher und mit jedem Neustart weg. Hintergrund: Nach fehlenden Schnitzeln auf Lieferbons am 7.11. waren die Bons und das Protokoll von vor 18:29 Uhr nicht mehr da.

2026-11-05 == mySeat v6.75.0 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert (Sicherheitsprüfung): Der Frame-Schutz (Content-Security-Policy "frame-ancestors 'self'" und X-Frame-Options SAMEORIGIN) gilt jetzt für die ganze Installation, also auch für den Backend-Login, das Backend, die Monitore und die Installation, nicht mehr nur für order/. Fremde Seiten können sie nicht mehr unsichtbar überlagern (Clickjacking). Der Ordner api/ (Buchungsformular und Bewertungs-Widget auf den Webseiten des Restaurants) nimmt den Schutz in einer eigenen api/.htaccess wieder zurück und bleibt einbettbar.

2026-11-05 == mySeat v6.74.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Webshop, Sicherheitsprüfung): Die Fahrerseite (order/driver.php) lässt sich mit einem eigenen Schlüssel schützen. Die Traccar-Geräte-ID ist eine kurze Zahl und leicht zu erraten; wer sie kannte, sah die Aufträge samt Kundenadressen und konnte Lieferungen annehmen. Im Backend (Einstellungen > Lieferservice > Fahrer) gibt es pro Fahrer "Geschützten Link erzeugen": Der Link <code>driver.php?device=ID&k=SCHLÜSSEL</code> wird einmal angezeigt (in der Datenbank liegt nur der Hash), der Fahrer öffnet ihn einmal auf seinem Handy, der Schlüssel bleibt danach als Cookie im Browser und wird aus der Adresszeile entfernt. "Neuen Link erzeugen" sperrt den alten sofort. Fahrer ohne Schlüssel funktionieren wie bisher, bis ein Link erzeugt wird. Die GPS-Meldung der Traccar-App (driver_gps.php) bleibt unverändert, weil Traccar die ID nicht ändern lässt. Neue Spalte tp_shop_drivers.access_hash (wird beim ersten Aufruf angelegt).
 * Geändert (Gutschein-PIN): Neue PINs der Mitarbeiter haben 6 bis 8 Ziffern, nicht alle gleich und keine Zahlenfolge (123456, 654321). Bereits gesetzte PINs mit 4 oder 5 Ziffern gelten weiter. Dazu zählt die Einlöse-Seite falsche PINs jetzt auch über alle Gutscheine und Adressen zusammen (60 in 15 Minuten); danach wartet das Formular, im Backend lässt sich weiter einlösen.

2026-11-05 == mySeat v6.73.0 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert (Webshop, Sicherheitsprüfung): Die Gästeseiten (order/) lassen sich nur noch innerhalb der eigenen Domain in einen Rahmen einbetten (Content-Security-Policy "frame-ancestors 'self'" und X-Frame-Options SAMEORIGIN). Der Chat im Shop funktioniert weiter, fremde Seiten können Kasse oder Gutschein nicht mehr unsichtbar überlagern (Clickjacking). Die Widgets unter api/ bleiben absichtlich einbettbar.
 * Neu: Strict-Transport-Security (sechs Monate, ohne Subdomains) auf beiden Hosts: Browser rufen sie danach nur noch über https auf.

2026-11-05 == mySeat v6.72.0 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert (Webshop, Sicherheitsprüfung): Das Sitzungs-Cookie der Gästeseiten ist jetzt HttpOnly, Secure (bei https) und SameSite=Lax. Vorher setzte der Server keine dieser Flags. Der Rückweg von Mollie funktioniert weiter (normaler Link).
 * Geändert: Die Kartenkacheln (tile_proxy.php) gibt es nur noch für das Liefergebiet (51,9 bis 52,4 N, 9,5 bis 10,4 O) und Zoom 10 bis 19. Vorher konnte jeder beliebige Kacheln anfordern, die bei uns gespeichert wurden (Platte voll, OpenStreetMap-Sperre).
 * Geändert: Eigene Gutschein-Bilder: höchstens 10 pro Stunde und Adresse (zusätzlich zu 6 pro Sitzung), und der Ordner nimmt höchstens 400 Bilder auf (vorher räumte nur ein Zufallslauf nach 2 Tagen auf).

2026-11-05 == mySeat v6.71.0 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert (Webshop, Stresstest mit Extremdaten, Skill "break-ui"): Shop, Kasse und Gutschein wurden mit der schlimmsten realistischen Datenlage geprüft (82 Gerichte mit Titeln, Beschreibungen und Allergenen an der Spaltengrenze, 12 Varianten, 33 Zusatzoptionen, 60 Getränke, Beträge bis 4.999 €, fehlende/hohe/breite Bilder, Namen wie "Wiśniewska-Kowalczyk"). Alle gefundenen Brüche sind behoben.
 * Behoben: Beträge haben überall Tausenderpunkte ("1.234,50 €", Shop, Warenkorb, Kasse).
 * Behoben: Lange Beschreibungen in der Speisekarte sind auf drei Zeilen begrenzt, mit "mehr / weniger". Sehr lange Kategorienamen werden in den Chips mit "…" gekürzt (voller Name im Tooltip), Überschriften werden bei mehr als 48 Zeichen etwas kleiner.
 * Behoben: Produkte, deren Bilddatei fehlt oder nicht lädt, zeigen keinen leeren Rahmen mehr; die Karte rückt zusammen. Kurze Suchbegriffe finden exakte Wörter wieder.
 * Behoben: Die Lieferart-Knöpfe in der Kasse und lange Adressen können die Seite nicht mehr breiter als den Bildschirm machen (0 px Überlauf bei 390 px, getestet mit vier langen Adressen).
 * Behoben: Die Summe im Warenkorb klebt unten nur noch, wenn der Bildschirm mindestens 600 px hoch ist. Am Handy im Querformat blieb sonst kaum Platz für die Liste.
 * Behoben (Gutschein): Die Schriften Raleway und Cormorant Garamond enthalten jetzt auch Latin-Extended (Polnisch, Tschechisch, Türkisch, Ungarisch usw.). Vorher fehlten dort Buchstaben wie ś, ł, ő, ğ auf der Karte; die lateinischen Zeichen sind unverändert (pixelgleich geprüft, Lizenz OFL).
 * Behoben (Gutschein): Emoji und Bildzeichen lassen sich nicht auf die Karte drucken und werden entfernt; im Formular steht jetzt ein Hinweis dazu. Namen auf der Karte laufen in der Textspalte (11 pt, höchstens 3 Zeilen, Kürzung mit "…"), die Nachricht hat Vorrang und wird nicht mehr abgeschnitten.
 * Geändert (intern): Die PHP-8.5-Warnungen durch imagedestroy() sind entfernt (bringt in PHP 8 nichts), neue Funktion shop_img_ok() prüft lokale Produktbilder.

2026-11-05 == mySeat v6.70.0 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert (Webshop, Handy-Gefühl, Review mit dem Skill "mobile-native"): Alle 66 :hover-Regeln der Shop-Stylesheets (shop, konto, gutschein, pizza, chat) stehen jetzt hinter "@media (hover: hover) and (pointer: fine)". Vorher blieb ein angetipptes Element am iPhone im Hover-Zustand (Farbe, Rand), bis man woanders tippte. Die Umstellung erfolgte per Skript und wurde im Browser gegen die alten Dateien verglichen: 0 Unterschiede in den Regeln, nur der Rahmen ist neu. Mit der Maus ändert sich nichts.
 * Neu: Das graue Aufblitzen beim Tippen ist abgeschaltet (-webkit-tap-highlight-color), dafür haben alle Knöpfe und die Kassen-Links sofort einen Druckzustand (die Fläche schrumpft kurz auf 97 %, mit der Einzel-Eigenschaft "scale", die "transform" in Ruhe lässt).
 * Neu: touch-action: manipulation auf Knöpfen, Links und Feldern. Zweimal schnell auf "+" zu tippen zoomt die Seite nicht mehr, und es gibt keine Klick-Verzögerung. Knöpfe, Hinweise (summary) und Rollen-Knöpfe lassen sich bei langem Druck nicht mehr markieren (keine Auswahl, kein Kontextmenü); der Seitentext bleibt markierbar.
 * Behoben: Das Link-Feld im gemeinsamen Warenkorb hatte 14 px Schrift; iOS zoomte beim Antippen in die Seite. Jetzt 16 px.
 * Geändert: Seitenhöhe mit "100dvh" statt nur "100vh" (die Adressleiste von Safari verschiebt nichts mehr), die "Bald da"-Seite nutzt "100svh". Scrollende Bereiche in Dialogen und im Warenkorb ziehen die Seite dahinter nicht mehr mit (overscroll-behavior: contain).
 * Neu: Rand für Kerbe, Dynamic Island und Home-Leiste auf iPhones im Querformat und als installierte App (Manifest "standalone"): links, rechts und oben (Kopfzeile, Warenkorb, Produktdialog, Warenkorb-Leiste und Fortschrittsleiste der Kasse). Auf Geräten ohne Kerbe bleiben alle Maße gleich (geprüft).
 * Neu: viewport "interactive-widget=resizes-content" auf Shop, Kasse, Status und Gutschein: Auf Android schiebt die Tastatur die Leisten am unteren Rand nach oben, wie es iOS schon macht.

2026-11-05 == mySeat v6.69.3 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert (Gutscheine, Etikett): Das Dymo-Etikett für nummerierte Vordrucke steht jetzt hochkant (54 mm breit, 101 mm hoch, Seite im PDF 54 x 101 mm) statt quer. Von oben nach unten: "Dein Webshop-Code", der Code (36 pt), "Einlösen auf amadeus.delivery", eine gestrichelte Linie, der QR-Code fürs Team (bis 40 mm groß, scannt aus größerer Entfernung) mit "Nur für das Team", darunter Nummer und Gültigkeit (10 pt). Alles mittig, schwarz auf weiß, mit 4 mm Rand. Eine sehr lange Adresse (Einstellung "gv_site_host" / "gv_shop_host") wird zuerst kleiner, dann in zwei Zeilen umbrochen. Die Texte sind unverändert, nur die Anordnung ist neu.
 * Behoben: Die Schriftgrößen des Etiketts waren bisher um ein Drittel größer als angegeben (GD rechnet Punkte bei 96 dpi, nicht bei 300 dpi); das Etikett rechnet jetzt in echten Punkten, wie sie im Kommentar stehen. Beim hochkanten Etikett passte die Überschrift sonst nicht mehr in die Spalte.
 * Hinweis zum Drucken: Im Druckdialog das Papier "54 x 101 mm" (Dymo 99014) und "Hochformat" wählen, Skalierung 100 %.

2026-11-05 == mySeat v6.69.2 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert (Webshop, Statusseite): Die Überschrift ("Danke, deine Bestellung ist eingegangen" usw.) skaliert mit der Bildschirmbreite (32 px bei 390 px, mindestens 30 px, höchstens 40 px wie bisher). Auf dem Handy steht sie jetzt in zwei ausgewogenen Zeilen statt in drei ("Danke, deine Bestellung / ist eingegangen"); auf dem kleinsten iPhone (320 px) braucht nur der längste Text ("Deine Bestellung ist fertig und wird gleich abgeholt") drei Zeilen. Die Zeilenhöhe ist etwas luftiger (1,12).

2026-11-05 == mySeat v6.69.1 == amadeushi - http://github.com/amadeushi/myseat

 * Geprüft (Gutscheinshop, UI/UX-Review mobil, 390 px): Bestellformular, Statusseite, Karte hinter dem QR-Code, Widerruf; Kontrast, Schriftgrößen, Beschriftungen, Überbreite, versteckte Elemente. Keine Kontrast-, Beschriftungs- oder Überbreite-Fehler; die Felder sind 48 px hoch mit 16 px Schrift, Auswahlkarten und Bedingungs-Haken haben große Tippflächen.
 * Behoben: Der Bereich zum Verschieben des eigenen Bildes (Hinweis "Ziehe dein Bild in der Vorschau ..." und drei Regler) war seit v6.65.0 auch bei den Standardmotiven sichtbar, obwohl er dort nichts tut. Grund: Die Anzeige "display: grid" überschrieb das Attribut "hidden". Jetzt erscheint er nur noch, wenn ein eigenes Bild gewählt ist.
 * Geändert (Formular): Name und E-Mail stehen auf dem Handy untereinander statt nebeneinander (eine Adresse passt nicht in die halbe Breite); die drei Regler zum Verschieben des eigenen Bildes sind 44 px hoch (vorher 32 px); der Link "Vertrag widerrufen" im Text hat eine größere Trefferfläche; die Tastatur zeigt bei den Feldern "Weiter", "Fertig" oder "Los" (enterkeyhint), das Telefonfeld öffnet die Telefontastatur.

2026-11-05 == mySeat v6.69.0 == amadeushi - http://github.com/amadeushi/myseat

 * Geprüft (Webshop, UI/UX-Review mobil, 390 px): Shop-Seite, Warenkorb, Produktdialog, Kasse und Statusseite gegen Kontrast (WCAG 4,5:1 bzw. 3:1), Schriftgrößen (nichts unter 12 px), Beschriftung aller Felder und Knöpfe, Bild-Alt-Texte, Tippflächen und waagerechte Überbreite. Ergebnis: keine Kontrast-, Beschriftungs- oder Überbreite-Fehler; die Felder der Kasse sind 48 px hoch mit 16 px Schrift (kein Zoomen am iPhone) und haben die richtigen Autofill-Werte.
 * Neu (Warenkorb): Zwischensumme, Liefergebühr und der Knopf "Zur Kasse" bleiben am unteren Rand des Warenkorbs haften, solange der Knopf sonst weiter unten im langen Warenkorb stünde. Am Ende der Liste läuft alles wie bisher weiter. Gilt auch für die Spalte am Desktop. Der Raum unter der letzten Zeile gehört zum Inhalt, sodass unter der haftenden Summe nichts durchscheint; auf dem iPhone mit Sicherheitsabstand unten.
 * Geändert (Tippflächen): Der Logo-Link oben (40 px), die Knöpfe "Doch liefern lassen" / "Liefern lassen" auf der Statusseite (40 px, jetzt 44 px) und die kleinen Links "Jetzt anmelden" im Warenkorb, in der Kasse und auf der Statusseite haben jetzt eine Trefferfläche von mindestens 44 px; das Aussehen und das Layout bleiben gleich.
 * Neu (Kasse): Die Tastatur am Handy zeigt bei Name, Telefon und E-Mail "Weiter" und bei der Anmerkung "Fertig" (enterkeyhint).

2026-11-04 == mySeat v6.68.3 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Gutscheinshop): Doppelklick-Schutz auf dem Server. Das Bestellformular trägt ein verstecktes Feld mit einem Zufallsschlüssel, der bei jeder Anzeige der Seite neu entsteht. Derselbe Schlüssel erzeugt nie eine zweite Bestellung und damit nie einen zweiten nummerierten Gutschein (ein Vordruck-Gutschein würde sonst eine zweite gedruckte Nummer reservieren): Wird das Formular noch einmal gesendet (Doppeltipp, "Formular erneut senden" nach dem Zurück-Knopf), geht der Gast zur offenen Zahlung der ersten Bestellung oder zu deren Statusseite. Eine stornierte Bestellung gibt ihren Schlüssel wieder frei. Neue Spalte idem in tp_gv_orders (entsteht beim ersten Aufruf).

2026-11-04 == mySeat v6.68.2 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Webshop, iPhone/Safari): Das Wischen zum Schließen war dort kaum nutzbar. Safari entscheidet in den ersten Pixeln einer Geste, ob die Seite scrollt oder wackelt, und danach lässt sich die Berührung nicht mehr übernehmen. Die Richtung wird deshalb jetzt mit der allerersten Abwärtsbewegung festgelegt (vorher erst nach 10 px, da war es zu spät), und jedes Sheet hat von Anfang an einen Listener, der die Berührung anhalten darf (das verlangt Safari).
 * Behoben: Ein Warenkorb, der auf dem Handy nur ein paar Pixel breiter war als der Bildschirm, galt als seitlich scrollbar, und die Geste startete nie. Geprüft werden jetzt nur Reihen im Sheet (z. B. Chips), nicht das Sheet selbst.

2026-11-04 == mySeat v6.68.1 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Webshop, Handy): Das Wischen zum Schließen funktionierte nur bedingt. Es griff nur auf der schmalen Kopfzeile des Warenkorbs oder Dialogs; jetzt folgt das Sheet dem Finger von überall, solange der Inhalt unter dem Finger ganz oben steht (sonst scrollt der Inhalt wie gewohnt). Gilt für Warenkorb, Produktdialog, Konto- und Gruppendialog; Pizza- und Schnitzel-Konfigurator nur über die Kopfzeile, weil sie eigene Gesten haben. Sideways-Wischen (Chip-Reihen) und Eingabefelder bleiben unberührt.
 * Behoben (Webshop, Handy): Wurde der Warenkorb mitten in der Geste neu gezeichnet (Angebote laden nach, gemeinsamer Warenkorb ändert sich), blieb das Sheet halb heruntergezogen stehen, weil die Bewegung des Fingers die Seite nicht mehr erreichte. Die Bewegung hängt jetzt an dem Element, das zuerst berührt wurde, und eine verlorene Berührung wird beim nächsten Antippen zurückgesetzt.
 * Geändert: Ein schneller Schlenker am Ende der Geste reicht zum Schließen (Geschwindigkeit der letzten 120 ms, nicht der ganzen Geste); der scrollende Teil des Produktdialogs zieht die Seite dahinter nicht mehr mit.

2026-11-04 == mySeat v6.68.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Webshop, Bestellung): Doppelklick-Schutz auf dem Server. Die Kasse schickt pro Bestellversuch einen Schlüssel mit; derselbe Schlüssel erzeugt nie eine zweite Bestellung (zwei Tipper, oder der Gast sendet noch einmal, weil die Antwort verloren ging). Der Server antwortet dann mit der ersten Bestellung, bei offener Online-Zahlung mit dem noch offenen Zahlungslink. Antwortet der Server mit "nicht möglich" oder wurde die Bestellung storniert, bekommt der nächste Versuch einen neuen Schlüssel. Neue Spalte idem in tp_shop_orders (entsteht beim ersten Aufruf).
 * Neu (Webshop, Handy): Die Zurück-Geste schließt den Warenkorb und die Dialoge (Produkt, Konto, Pizza, Schnitzel), statt den Shop zu verlassen. Ein Wisch nach unten auf die Kopfzeile schließt sie ebenfalls (nur Finger und Stift, bis 700 px Breite); ein langer oder schneller Wisch schließt, ein kurzer federt zurück. Oben im Warenkorb und im Produktdialog sitzt dafür ein kleiner Griff.
 * Neu (Webshop, Rückgängig): Artikel entfernen, "Warenkorb leeren" und Favoriten entfernen fragen nicht mehr nach, sondern zeigen einen Hinweis mit "Rückgängig" (6 Sekunden). Der Hinweis sitzt bei offenem Warenkorb ganz unten und verdeckt den Kassenknopf nicht.
 * Neu (Webshop, Feinschliff): Übergang zwischen Shop, Kasse und Statusseite (View Transitions, nicht bei reduzierter Bewegung); die Kasse wird im Chrome vorgeladen, sobald man sich dem Link "Zur Kasse" nähert (Speculation Rules; die Kasse lädt neu, wenn sich der Warenkorb inzwischen geändert hat); Gerichtsbilder zeigen eine weiche Vorschau (ein 20 px breites Bild, rund 1 KB, inline), bis das echte Bild da ist; Skeleton statt Text bei den Zeiten in der Kasse und im gemeinsamen Warenkorb; "text-wrap: balance" für Überschriften im ganzen Shop; die Tippfläche der kleinen Mengenknöpfe im Produktdialog ist 44 px groß (sie sehen gleich aus).
 * Nicht umgesetzt (bewusst): Befehlsmenü (Cmd+K), Tastenkürzel-Hinweise, Stale-while-revalidate für Speisekarte und Preise (Preise und Pausen müssen aktuell sein), Squircle-Ecken.

2026-10-23 == mySeat v6.67.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Reservierung): "Bestätigung erneut senden" in den Reservierungsdetails. Der Gast bekommt die aktuellen Angaben per E-Mail (mit Kalenderdatei und Stornolink); hat er keine E-Mail-Adresse, aber eine Handynummer, geht eine SMS raus (wenn SMS eingeschaltet ist). Nicht möglich bei stornierten, unentschiedenen oder vergangenen Reservierungen.
 * Neu (Reservierung bearbeiten): Haken "Gast über die Änderung informieren" im Bearbeiten-Formular; nach dem Speichern geht dieselbe Nachricht raus. Nach dem Senden steht oben eine Bestätigung, bei einem Fehler ein Hinweis, dass gespeichert wurde, der Gast aber nicht informiert ist.
 * Die Mail weist ausdrücklich auf die Änderung hin (Betreff "Aktualisiert: Deine Reservierung am ...", Überschrift "Deine Reservierung wurde geändert", Satz, dass die neuen Angaben alles Frühere ersetzen). Die Kalenderdatei hat dieselbe Kennung mit höherer Sequenz, damit der alte Eintrag ersetzt wird.
 * Hinweis: Version v6.66.0 (Tageszeiten) ist in diesem Release enthalten.

2026-10-23 == mySeat v6.66.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Tagesdetails): Für einen einzelnen Tag lassen sich Beginn und Ende der Reservierungszeit abweichend eintragen, zum Beispiel früher beginnen. Das Feld sitzt in den Tagesdetails neben Ruhetag und Kommentar; "Wie üblich" setzt den Tag zurück. Pausenzeiten gibt es dafür nicht.
 * Die Zeiten gelten im Backend und im Online-Buchungsformular. Bestehende Reservierungen außerhalb des neuen Fensters bleiben bestehen; beim Speichern kommt ein Hinweis, wie viele es sind.
 * Datenbank: Die Tabelle maitre bekommt beim ersten Aufruf zwei Spalten (day_open_time, day_close_time).

2026-10-22 == mySeat v6.65.2 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Gutscheine, Etikett): Der Knopf "Etikett" führte seit v6.64.0 zu einem Serverfehler 500, weil die Funktion gv_label_pdf beim Umbau der Karte versehentlich aus shop_voucher_pdf.class.php herausgefallen war. Sie ist wieder da, und ein Test prüft sie jetzt (eine Seite, 101 x 54 mm).
 * Geändert (Gutscheine, Etikett): Das Etikett gibt es nur noch für nummerierte Vordrucke. Bei PDF-Gutscheinen und bei Karten, die aus dem Shop gedruckt werden, trägt die Karte den Code selbst; dort zeigt der Bestand keinen Knopf mehr, und die Adresse antwortet mit einer Meldung (404).

2026-10-22 == mySeat v6.65.1 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Kopfzeile des Backends): Seit dem Menüpunkt "Gutscheine" (v6.61.0) war das Menü mit seinen elf Punkten für die Zeile zu breit, "System" rutschte in der Desktop-Ansicht in eine zweite Zeile, bei jeder Fensterbreite. Jetzt gilt die kompaktere Schrift und die engeren Abstände bis 1499 Pixel Fensterbreite, und auf größeren Bildschirmen darf die Kopfzeile bis 1680 Pixel breit werden (vorher 1400). Gemessen: von 1280 bis 1920 Pixel steht das ganze Menü in einer Zeile. Unter etwa 1200 Pixel bricht das Menü weiterhin innerhalb seines Platzes um, wie schon vorher.

2026-10-22 == mySeat v6.65.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Gutschein-Shop, eigene Bilder): Der Gast kann den Ausschnitt seines Bildes wählen. In der Vorschau lässt sich das Bild mit Finger oder Maus verschieben, dazu gibt es die Regler "Größe", "Waagerecht" und "Senkrecht" (auch mit der Tastatur) und den Knopf "Zurücksetzen". Der Zoom ist begrenzt, damit der Ausschnitt mindestens etwa 1250 Pixel breit bleibt (bei einem Bild an der Mindestgröße von 1500 x 1000 Pixel also kaum Zoom, bei einem Handyfoto bis zu 4-fach). Position und Zoom werden mit der Bestellung gespeichert und gelten für Vorschau, PDF, Druckkarte, EchtPost-Motiv und die Seite hinter dem QR-Code. Bei den Foto- und Zeichnungs-Motiven ändert sich nichts. Am Handy ist die Vorschau beim Ziehen gesperrt für das Scrollen, solange ein eigenes Bild gewählt ist (zum Scrollen am Rand oder darunter wischen).
 * Hinweis: Beim ersten Aufruf legt mySeat drei Spalten crop_x, crop_y, crop_z an tp_gv_orders selbst an.

2026-10-22 == mySeat v6.64.2 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Gutschein-Shop, Seite order/gutschein.php): Auf dem Desktop lag die angeheftete Vorschau am Seitenende über dem Abschnitt "Du hast einen Gutschein bekommen?", die Texte überlagerten sich. Die Vorschau endet jetzt am Ende ihrer Zeile und klebt nur noch daneben. Am Handy war es nicht betroffen (dort liegt die Vorschau normal über dem Formular).

2026-10-22 == mySeat v6.64.1 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert (Gutscheine, Motive): Die drei gezeichneten Motive (Geburtstag, Jubiläum, Brief) sind mittig neu gezeichnet und etwas größer, mit Glanz und Konfetti bzw. Sternen rund um den Gegenstand. Vorher saß der Gegenstand rechts (für Text auf der linken Seite), seit dem Balken unter dem Bild wirkte die linke Hälfte leer.
 * Geändert (QR-Seite): Unter dem Einlöse-Formular steht ein Hinweis für das Team: "Teilbeträge sind möglich, der Rest bleibt auf dem Gutschein. Eine Barauszahlung gibt es nicht."

2026-10-22 == mySeat v6.64.0 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert (Gutscheine, Aufbau der Karte wie bei FirstVoucher): Die Vorderseite zeigt das Motiv unverfälscht (nur auf das Format zugeschnitten, kein Verlauf, kein Text auf dem Foto) über einem einfarbigen dunklen Balken mit Logo, "GUTSCHEIN" und Betrag. Dadurch ist der Text bei jedem Motiv gleich lesbar, auch bei einem hochgeladenen Foto. Grußworte, Nummer, Code, Gültigkeit, der QR-Code für das Team und eine Kurzfassung zum Einlösen stehen auf der Rückseite (A6, auf Papierfarbe, dunkle Schrift, mindestens 8 pt, Hauptteile 9 bis 15 pt). Das Gäste-PDF hat drei Seiten mit je einer Aufgabe: 1 "Dein Gutschein" (Vorder- und Rückseite groß und aufrecht, zum Lesen und Zeigen am Bildschirm), 2 "Zum Ausdrucken und Falten" (drei Schritte, die Karte als Klappkarte 148 x 210 mm mit Schnittmarken und gestrichelter Faltlinie; gefaltet ergibt sie eine fertige A6-Karte), 3 "So löst du ihn ein" (Hinweise, Kleingedrucktes, anklickbare Links). Der Text der Mail zum PDF verweist jetzt auf Seite 2.
 * Neu (Shop): Die Vorschau zeigt Vorderseite und Rückseite zum Umschalten (die Rückseite erscheint beim Tippen der Worte). Eigene Bilder müssen jetzt mindestens 1500 x 1000 Pixel haben (vorher 900 x 600), damit die Karte scharf druckt.
 * Geändert (EchtPost): Nummer, Code und Gültigkeit stehen im Text der Rückseite, der QR-Code über qr_code_url; die Vorderseite trägt sie nicht mehr.
 * Geändert (QR-Seite): Die Seite zeigt die Gutscheinnummer und den Namen als Text.
 * Hinweis: Die Kurzfassung auf der Rückseite der Karte ("Einlösen") ist ein neuer Text und gehört zur Freigabe.

2026-10-22 == mySeat v6.63.1 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert (Gutscheine, Lesbarkeit der Karte und des PDFs): Alle Schriften sind jetzt in echten Druckgrößen gesetzt. Vorher waren Hinweise und Fließtext nur 4 bis 6 pt groß, die Fußzeilen 3 bis 5 pt, zwei Grautöne erreichten den Kontrast nicht. Jetzt: Karte (A6) Betrag 38 pt, Nachricht 12 bis 15 pt (bis zu fünf Zeilen), Namen 12 pt, Nummer, Code und Gültigkeit 10 pt, Text und Beschriftungen in hellem Creme statt durchscheinend; Rückseite 9 bis 10 pt, Kleingedrucktes 8 pt, Kontrast mindestens 9:1; Gäste-PDF Titel 18 pt, Zwischentitel 12 pt, Text 11 pt, Kleingedrucktes 9 pt. Bei sehr langen Namen und Nachrichten wird der Betrag automatisch etwas kleiner, damit nichts überlappt; eine zu lange Nachricht wird sichtbar mit "..." gekürzt. Das Gäste-PDF ist dadurch größer (etwa 0,7 MB).

2026-10-22 == mySeat v6.63.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Gutscheine, Etikett für nummerierte Vordrucke): Nach dem Anlegen eines Vordrucks (Gutscheine > Vordruck verkaufen) gibt es den Knopf "Etikett drucken (Dymo 54 x 101 mm)", im Bestand bei jedem Gutschein mit Code den Knopf "Etikett". Das PDF ist 101 x 54 mm quer (Dymo 99014, 300 dpi, schwarz auf weiß) und zeigt dem Gast links seinen Code mit der Erklärung "Online einlösen: Code für den Webshop" und rechts den QR-Code mit dem Hinweis "Nur für das Team" (führt auf die Einlöse-Seite mit PIN). Importierte Gutscheine haben keinen Code, dort gibt es kein Etikett.
 * Geändert (Gutscheine, Lesbarkeit): Das Etikett ist für gutes Lesen gesetzt: Code etwa 34 pt, Anweisung und Hinweis 13 pt, nichts unter 10 pt, alles schwarz auf weiß in kräftiger Schrift, nur ein Hinweis pro Stelle. Die Schrift Raleway zeigt Ziffern jetzt als Versalziffern auf der Grundlinie (vorher rutschte zum Beispiel die 7 unter die Zeile), das gilt auch für Nummer, Code und Daten auf Karte und PDF.

2026-10-22 == mySeat v6.62.1 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Gutscheine, Backend): In den Einstellungen gibt es das Feld "Website in der Fußzeile des PDFs" (Standard amadeus-hildesheim.de, ein vorangestelltes https:// wird entfernt, leer = keine Website). Vorher ließ sich der Wert nur in der Datenbank ändern.

2026-10-22 == mySeat v6.62.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Gutscheine, Karte aus dem Shop): Bei "Per Post" und "Abholung" bekommt der Gutschein jetzt eine eigene Nummer und einen eigenen Code. Im Backend (Gutscheine > Aufträge) gibt es den Knopf "Karte drucken": ein A4-PDF mit der persönlichen Karte im Maß A6 quer (148 x 105 mm, Schnittmarken) und der Rückseite mit den Einlöse-Hinweisen, zum beidseitigen Druck auf Karton. "Verschickt / bereitgelegt" benachrichtigt den Käufer, eine Vordruck-Nummer ist dafür nicht mehr nötig. Der numerierte Vordruck bleibt als Einstellung (Gutscheine > Einstellungen > Karten per Post).
 * Neu (Gutscheine, QR-Code): Der QR-Code führt auf eine Seite für das Team (order/gutschein_karte.php, gefunden über einen nicht erratbaren Schlüssel statt der Nummer). Sie zeigt den Gutschein als Karte mit dem Restguthaben und löst mit der PIN eines Mitarbeiters ganz oder in Teilbeträgen ein. Die PIN allein findet den Mitarbeiter (PINs müssen jetzt eindeutig sein), falsche PINs werden pro Gutschein und pro Adresse gezählt und sperren.
 * Neu (Gutscheine, EchtPost, ausgeschaltet): Optionale Anbindung an echtpost.de: nach der Zahlung wird die Karte als Postkarte gedruckt, frankiert und verschickt (Einstellung "Postkarte über EchtPost", Schlüssel im Backend, Webhook order/echtpost_webhook.php). Fehler stehen am Auftrag, eine noch nicht gedruckte Karte wird beim Widerruf zurückgerufen. Achtung: Die Postkarte hat keinen Umschlag, Nummer und Code sind offen lesbar.
 * Geändert (Gutscheine, Format und PDF): Die Karte ist jetzt A6 quer (vorher 190 x 127 mm) und paßt in einen C6-Umschlag. Das Gäste-PDF hat eine Fußzeile wie bei FirstVoucher (Gutschein-, Bestellnummer, Kaufdatum, Link zu den Bedingungen, Anschrift, Kontakt, Website) und anklickbare Links.
 * Geändert (Gutscheine, Texte): Die Texte des Shops, der Status-Seite, des PDFs, der Mails und der Bedingungen (neu: "Das Wichtigste in vier Sätzen") sind überarbeitet.
 * Neu (Einstellung): gv_site_host (Website auf dem Gutschein, Standard amadeus-hildesheim.de), gv_post_mode (print, blank, echtpost; Standard print), gv_ep_key (EchtPost-Schlüssel, verschlüsselt).
 * Hinweis: Beim ersten Aufruf legt mySeat fünf Spalten ep_* an tp_gv_orders selbst an.

2026-10-21 == mySeat v6.61.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Gutscheine, Backend): Neuer Menüpunkt "Gutscheine" (Seite 15) für Wertgutscheine mit Guthaben statt FirstVoucher. Reiter Einlösen (Nummer prüfen, ganzen Betrag oder Teilbetrag mit der PIN der Mitarbeiterin bzw. des Mitarbeiters einlösen), Aufträge (Post und Abholung erledigen mit der aufgedruckten Vordruck-Nummer, Erstattung nach Widerruf per Klick über Mollie), Bestand (Filter, Suche, Verlauf, Sperren, Korrigieren, Gültigkeit ändern, CSV), Vordruck verkaufen, Import der offenen FirstVoucher-Gutscheine (Nummer; Restwert; Wert; gültig bis, mit Vorschau), PINs je Mitarbeiter (5 Fehlversuche sperren 15 Minuten) und Einstellungen. Das Guthaben ändert sich nur mit einer einzigen bedingten Abbuchung, zwei Kassen können denselben Rest nicht doppelt einlösen. Jede Änderung steht mit Person und Zeit im Verlauf des Gutscheins. Gültig drei Jahre ab Ende des Ausstellungsjahres, wie in den AGB. Mehrzweck-Gutschein: keine USt beim Verkauf, die Umsatzsteuer entsteht bei der Einlösung.
 * Neu (Gutschein-Shop für Gäste, ausgeschaltet): order/gutschein.php mit Live-Vorschau. Betrag, Motiv (8 Motive: 5 Fotos und 3 Illustrationen für Geburtstag, Jubiläum und Brief, oder ein eigenes Bild des Gastes), Widmung, Zustellung als PDF per Mail, Post oder Abholung, Bezahlung über Mollie. Das PDF hat Karte mit Logo, QR-Code, Nummer und Sicherheitscode. Dazu Status-Seite, Guthaben prüfen, "Vertrag widerrufen" (§ 356a BGB, zwei Schritte mit sofortiger Eingangsbestätigung) und Gutschein-Bedingungen als Entwurf nach den AGB. Der Shop öffnet nur, wenn im Backend "Shop eingeschaltet" und "Texte geprüft" gesetzt sind. Schriften Cormorant Garamond und Raleway (SIL Open Font License, web/fonts/gutschein).
 * Neu (Einlösen im Bestellsystem, ausgeschaltet): Beim Online-Bestellen und an der Telefonkasse lässt sich ein Gutschein mit Nummer und Sicherheitscode einlösen. Er zahlt bis zu seinem Guthaben, der Rest wird bar, per Karte oder über Mollie bezahlt und bleibt sonst auf dem Gutschein. Bei Storno oder fehlgeschlagener Zahlung geht das Geld zurück auf den Gutschein. Bon, Tagesbericht, Statusseite, Mail und Bestellliste zeigen den Gutscheinanteil. Eigener Schalter im Backend (Gutscheine > Einstellungen).
 * Geändert: Gast-Mails können Anhänge tragen (für das PDF). Der Mollie-Webhook erkennt auch Zahlungen für Gutschein-Bestellungen.
 * Hinweis: Beim ersten Aufruf legt mySeat die neuen Tabellen tp_gv_* und drei Spalten an tp_shop_orders (voucher_cents, voucher_id, voucher_back) selbst an.

2026-10-20 == mySeat v6.60.3 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Disposition, Dialog "Heute aus"): Beim Freischalten oder Sperren eines Gerichts weit unten in der Liste scrollte der ganze Dialog ans Ende, zeigte nur eine leere Fläche, und das Schließen-Kreuz lag außerhalb des Bildschirms (erst Hochscrollen brachte den Inhalt zurück). Ursache: der unsichtbare Schalter jeder Zeile hatte keinen eigenen Bezugsrahmen und lag deshalb tausende Pixel unterhalb im Dialog; der Fokus darauf scrollte den Dialog dorthin. Jetzt bleibt der Schalter in seiner Zeile, der Fokus scrollt nicht mehr, die Position der Liste bleibt erhalten, und der Dialog öffnet immer oben.
 * Behoben: Das Schließen durch Tipp neben das Fenster (v6.60.2) gilt nur noch für Klicks, die das Fenster selbst oder den dunklen Rand treffen, nicht für Klicks, die ein Name an seinen Schalter weitergibt.

2026-10-19 == mySeat v6.60.2 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert (Disposition): Der Dialog "Heute aus" lässt sich auch mit einem Tipp auf den dunklen Bereich neben dem Fenster schließen (auf dem Touchscreen gibt es kein Esc, und ein Fenster ohne sichtbares X darf den Bildschirm nicht blockieren). Eine Meldung oben (zum Beispiel "... ist wieder da") verschwindet auch mit einem Tipp auf die Meldung selbst, nicht nur mit dem X.

2026-10-19 == mySeat v6.60.1 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert (Schnitzel nach Wunsch): Der Teller zeigt bis zu 12 Dip-Schälchen in zwei Reihen (bisher passten nur 10 in die Zeichnung).
 * Speisekarte (Daten): Die Gruppe "Soßen zum Dippen" erlaubt jetzt bis zu 12 statt 9 (alle ihre 12 Soßen); die 9 stammten noch aus der alten Liste mit 9 Soßen. Gilt für alle Gerichte mit dieser Gruppe.

2026-10-19 == mySeat v6.60.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: "Genau so bestellen" von amadeus.delivery. Der Link der Pizza- und Schnitzel-Seite trägt die Zusammenstellung hinter dem # (#bau=..., das geht an keinen Server). Die Bestellseite öffnet das Gericht in seinem Konfigurator schon so belegt; der Gast tippt selbst auf "In den Warenkorb" (Preis, Teig und Rest sind vor ihm). Gericht und Zutaten werden über ihre Namen gefunden (die Karte hat andere Nummern als die Demo); eine Zutat, die es nicht mehr gibt, wird weggelassen und genannt; ist der Shop zu oder das Gericht aus, kommt ein Hinweis. In order/shop.js (bau()) und als edit.prefill in pizza.js und schnitzel.js. Dazu: das Bild des Zeus-Würfels in der Pizza-Demo der Website lässt sich über api.zeus setzen.

2026-10-19 == mySeat v6.59.2 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert (Pizzakonfigurator, Zeus würfelt): Es kommt genau eine Fleischsorte (oder ein veganer Fleischersatz) auf die Pizza, und der vegane Pizzaschmelz wird nur gewürfelt, wenn der Dinkel-Roggen-Teig (vegan) gewählt ist.

2026-10-19 == mySeat v6.59.1 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Pizzakonfigurator): "Zeus würfelt". Der Knopf oben im Dialog legt eine zufällige Belegung auf den Teig (höchstens eine Soße und ein Käse, ein bis drei Beläge je Gruppe, bis zu zwei Dips; der Teig bleibt, wie der Gast ihn gewählt hat). Die Beläge fallen nacheinander auf die Pizza. Ein kurzer Hinweis sagt, dass Zeus gewürfelt hat; er verschwindet mit dem nächsten Antippen.
 * Speisekarte (Daten): "Schnitzel nach Wunsch" nutzt das Foto vom Sambalschnitzel; das Sambalschnitzel ist aus "Unsere Bestseller" entfernt.

2026-10-19 == mySeat v6.59.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Schnitzel nach Wunsch (Baukasten für die Bestellseite). Der gezeichnete Teller von amadeus.delivery/schnitzel-nach-wunsch/ hängt jetzt am echten Gericht: Sorte (Sambal, Jäger, Toskana) als Gruppe "Sorte", das Fleisch als Variante, die Beilage aus der Gruppe "Beilagen", die Dips aus "Soßen zum Dippen" (jetzt zwölf, mit Champignonrahm und Sticky Korean BBQ), eine Salatbeilage ist immer dabei. "Zeus würfelt" stellt einen zufälligen Teller zusammen. Der Dialog ist der des Pizzakonfigurators, die Preise kommen vom Server. Im Menü-Editor gibt es dafür den Konfigurator "Schnitzel nach Wunsch (Teller)" (Wert 3). Neue Dateien: order/schnitzel.js, order/schnitzel.css, order/zeus-stamp.png.
 * Speisekarte (Daten): neues Gericht "Schnitzel nach Wunsch" in Fleischgerichte (16,90 €, Hähnchenfleisch 17,90 €) und an erster Stelle in "Unsere Bestseller".

2026-10-19 == mySeat v6.58.3 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben: Wenn sich die Speisekarte ändert (zum Beispiel eine Soße oder eine ganze Liste zusammengelegt wird), ließ der Server eine Zutat oder Soße in einer offenen Kasse oder einem vollen Warenkorb stillschweigend weg. Jetzt lehnt er die Zeile ab mit "Eine gewählte Zutat oder Soße gibt es nicht mehr, weil sich die Speisekarte geändert hat. Bitte nimm das Gericht heraus und wähle es neu." (Bestellseite, Kasse, Chat, geteilte Bestellungen).
 * Neu (Kasse): Die Kasse prüft jede Minute und sobald der Bildschirm wieder aufwacht, ob sich Gerichte, Wahlmöglichkeiten oder Optionen geändert haben, und übernimmt die neue Karte (nicht bei offenem Dialog). Gerichte auf dem Bon, deren Auswahl nicht mehr passt, werden genannt.

2026-10-19 == mySeat v6.58.2 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Pizzakonfigurator): Mit v6.58.1 standen die gewählten Dips nicht mehr als Schälchen neben der Pizza, weil der Konfigurator nur das Symbol "dip" kannte. Jetzt gilt jedes Symbol "dip_..." als Dip. Die Schälchen neben der Pizza haben auch für Ketchup, Mayonnaise und vegane Vayonaise eine eigene Farbe.

2026-10-19 == mySeat v6.58.1 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben (Pizzakonfigurator): Die Dip-Soßen hießen nach dem Zusammenführen "extra ..." und wurden deshalb als Soße auf die Pizza gemalt statt als Dip-Schälchen daneben. Jede der zwölf Dip-Soßen (Sambal Hollandaise, Sauce Hollandaise, Knoblauch, Curry, Barbecue, Sticky Korean BBQ, Champignonrahm, Chili, Kräuterquark, Ketchup, Mayonnaise, vegane Vayonaise) hat jetzt ein eigenes Schälchen mit der passenden Farbe. Die Symbole stehen auch in der Auswahl des Menü-Editors.

2026-10-19 == mySeat v6.58.0 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert (Bestellseite): Gerichte, die gerade aus oder gesperrt sind, rücken ans Ende ihrer Kategorie (auch in der Rubrik "Unsere Bestseller" und im Bestell-Chat; die Kasse behält die feste Reihenfolge). Namen in den Auswahl-Kacheln brechen nicht mehr mitten im Wort um, der Preis rutscht stattdessen in die zweite Zeile; nach einem Schrägstrich darf umgebrochen werden. Der Knopf "Per Chat bestellen" sitzt unter 1024 px Breite in der Kopfzeile statt schwebend über der Liste (er verdeckte die "Wählen"-Knöpfe); auf dem Desktop bleibt er unten rechts.
 * Speisekarte (Daten, nicht im Code): Durchmesser 30,5cm bei Pizza-Kategorien und Pizzabrot, Leerzeichen am Trenner, einheitliche Schreibweisen (Couscous, Tomatensoße, Cocktailtomaten, Parmigiano Reggiano, Hinterschinken, Rinderhackfleisch), Bandnudeln I vor II, Literpreis und Pfand aus den Getränketexten entfernt.

2026-10-19 == mySeat v6.57.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: "Unsere Bestseller" als Auswahl statt Kopien. Im Menü-Editor hat jedes Gericht das Häkchen "Auch unter ‚Unsere Bestseller‘ zeigen" mit einer Position (1 = zuerst). Die Bestellseite zeigt die Rubrik an erster Stelle, dasselbe Gericht steht zusätzlich in seiner Kategorie. Es ist ein einziges Gericht: Preis, Zubehör, "heute aus" und "gesperrt" gelten an beiden Stellen. Name und Kurztext der Rubrik kommen aus den Einstellungen featured_title und featured_desc (Standard: "Unsere Bestseller"). Bestell-Chat und Kasse zeigen die Rubrik nicht, sie arbeiten mit den normalen Kategorien. Neue Spalte products.featured (wird automatisch angelegt).

2026-10-18 == mySeat v6.56.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Artikel auf unbestimmte Zeit sperren. In der Disposition (Dialog "Heute aus") hat jede Zeile einen Knopf "Sperren": der Artikel bleibt aus, bis er dort wieder freigegeben wird (Schalter ausschalten), auch über Mitternacht. Gesperrte Artikel stehen in einer eigenen Gruppe oben. Gäste sehen "nicht verfügbar" statt "heute aus", die Kasse "gesperrt". Texte im Bestell-Chat und der Kasse sagen jetzt "gerade nicht verfügbar", wenn ein Gericht nicht bestellbar ist. Keine Datenbankänderung (die Sperre ist das Datum 31.12.9999 in der Spalte der Tagessperre).

2026-10-18 == mySeat v6.55.1 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert: Bei einer Lieferando-Bestellung sind auf der Fahrerseite der Anruf-Knopf ("Anrufen über Lieferando") und "Ich bin vor Ort" ausgegraut, mit dem Hinweis auf die Lieferando Courier App. Der Server lehnt "Ich bin vor Ort" bei Lieferando-Bestellungen ebenfalls ab.

2026-10-18 == mySeat v6.55.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: "Alles dabei?" nach einer Lieferung. Auf der Statusseite kann der Gast bis 90 Minuten nach der Zustellung melden, dass etwas fehlt (zum Beispiel Beilagensalat oder Soße), den Fahrer direkt anrufen und wählen, ob nachgeliefert werden soll oder eine Gutschrift reicht. Eine Gutschrift bis 10 Euro (ein persönlicher Gutschein) wird sofort ausgestellt, darüber und ab der dritten Meldung in 30 Tagen gibt die Disposition frei. Eine Nachlieferung legt die Disposition als kostenlose Folgebestellung an (zählt nicht für Stempel, Bewertung und Tagesumsatz). Die Meldungen erscheinen als Karten in der Disposition und bei dem Fahrer, der geliefert hat. Aus, bis es unter Einstellungen > Gäste > "Meldung „Es fehlt etwas“" eingeschaltet wird.
 * Neu: Chat zur Meldung. Der Gast schreibt auf der Statusseite, die Disposition antwortet in der Meldungskarte (Schnellantworten, Anzeige "Gerade ist jemand da", ungelesene Nachrichten mit Ton). Ist der Gast nicht mehr auf der Seite, bekommt er höchstens zwei SMS je Meldung. Nachrichten werden nach 60 Tagen gelöscht. Aus, bis "Chat mit der Disposition zur Meldung" eingeschaltet wird.
 * Neu: Automatische Antwort zuerst (Schlüssel und Tageslimit des Bestell-Chats). Sie entscheidet nichts: Gutschrift und Nachlieferung bleiben bei der Disposition. Der Server prüft jede Antwort (keine Links, keine erfundenen Zahlen), bei Allergie, Beschwerde oder "Geld zurück" antwortet nie die KI, sondern ein fester Text, und die Karte zeigt "Braucht einen Menschen". "Übernehmen" schaltet sie für die Meldung ab. Aus, bis "Automatische Antwort zuerst" eingeschaltet wird.
 * Neu: Knopf "Ich bin vor Ort" in der Fahrer-Übersicht. Der Gast sieht auf der Statusseite "Dein Fahrer ist da" und bekommt eine Push-Meldung. Der Knopf geht nur, wenn die GPS-Position des Fahrerhandys nah an der Adresse ist (einstellbar, Standard 150 m; fehlt die Position, ist er nicht gesperrt). Aus, bis er unter Einstellungen > Lieferservice > "Ich bin vor Ort des Fahrers" eingeschaltet wird.
 * Neu: .gitignore für lokale Berichte und Konfiguration.

2026-10-17 == mySeat v6.54.4 == amadeushi - http://github.com/amadeushi/myseat

 * Korrigiert: Mails, die über den eigenen Mailserver eines Absender-Postfachs (Newsletter > Absender) verschickt werden, kamen ohne Betreff an, wenn der Betreff Sonderzeichen enthielt (zum Beispiel "€", "ü", "ö" oder "’"): zum Beispiel "Neue Bestellung ... (Lieferung, 24,50 €)", "Hat’s geschmeckt?", "Geschafft ... Gutschein über 5,00 €" und Betreffs mit Umlauten. Ursache: Die mitgelieferte Mail-Bibliothek (PHPMailer 5.2, Funktion EncodeQ) nutzte den Modifikator /e von preg_replace, den es seit PHP 7 nicht mehr gibt. Jetzt preg_replace_callback. Der Inhalt der Mails war nicht betroffen.

2026-10-16 == mySeat v6.54.3 == amadeushi - http://github.com/amadeushi/myseat

 * Neue Texte: Die Bitte um Feedback nach einer Reservierung fragt jetzt "Wie war dein Besuch bei uns?" und "Wie hat es dir bei uns gefallen?" (deutsch und englisch). Die Bewertungsbitte nach einer Bestellung endet mit "Hamun und Zeus".
 * Korrigiert: In den Mails an Gäste stand fest "Abend", auch wenn der Besuch zu einer anderen Tageszeit war. Betroffen waren die Anfrage und die Absage einer größeren Gruppe: "damit alles passt" und "Zu diesem Termin können wir eure Gruppe leider nicht unterbringen" (deutsch und englisch).
 * Korrigiert: In den Mails an das Restaurant über neue Reservierungen und Anfragen steht bei einer Person jetzt "1 Person" bzw. "1 guest" statt "1 Personen" (Betreff und Überschrift).

2026-10-16 == mySeat v6.54.2 == amadeushi - http://github.com/amadeushi/myseat

 * Neue Texte in den Reservierungsmails an Gäste (deutsch und englisch): die Anfrage einer größeren Gruppe ("Wir melden uns so schnell wie möglich bei dir" statt "mit einer festen Zusage") und die Erinnerung am Vortag ("dein Tisch wartet auf dich"). Korrigiert: Bei einer einzelnen Person heißt es jetzt "für 1 Person" bzw. "1 guest" statt "für 1 Personen" (Anfrage und Bestätigung). Die Mails an das Restaurant über neue Reservierungen sind unverändert.

2026-10-16 == mySeat v6.54.1 == amadeushi - http://github.com/amadeushi/myseat

 * Neue Texte: die Bestätigungsmail einer Bestellung (Einleitung ohne "frisch" und "gleich", bei Abholung steht die Bestellnummer in der Einleitung, Gruß "Guten Appetit, Hamun und Zeus"), und die Standardvorlagen der Automatiken "Wir vermissen dich" (jetzt "wann gibt es wieder Schnitzel?" mit Gutschein) und "Noch Interesse?" sowie die Vorschauzeile der Willkommensmail. Die gespeicherten Vorlagen im Backend waren schon aktualisiert, die Standardtexte gelten beim Zurücksetzen.

2026-10-16 == mySeat v6.54.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Im Mail-Baukasten (Newsletter, Mailings und Automatiken) gibt es den Block "Gruß mit Zeus": ein Gruß als Text und rechts daneben Zeus als kleines Bild (wie in den Stempelmails). Die Texte sind auf 160 Zeichen begrenzt, das Bild kommt aus dem Shop-Ordner (zeus_dot.png).
 * Neue Texte, im Ton von Hamun und mit Zeus am Ende: die Willkommensmail (kurze Geschichte der Lieferung, Gutschein, Zeus), die drei Erinnerungen (Stempelkarte fast voll, Stempel laufen ab, Gutschein läuft ab) und die zwei Stempelmails des Shops (Stempel gutgeschrieben, Karte voll). Der Gruß der Stempelmails und der Angebotsmail lautet jetzt "Guten Appetit, Hamun und Zeus". Die Mail "Stempel gutgeschrieben" bleibt eine reine Information ohne Knopf und ohne Aufforderung. Die Standardvorlagen der Automatiken enthalten die neuen Texte und eine Vorschauzeile.

2026-10-16 == mySeat v6.53.2 == amadeushi - http://github.com/amadeushi/myseat

 * Korrigiert: Bestellerfassung im Backend: Ein Gericht, das in der Dispo auf "heute aus" steht, ließ sich in den Warenkorb legen (der Server lehnte es erst beim Speichern ab). Die Kachel erscheint jetzt abgeblendet mit "HEUTE AUS" statt des Preises, ein Tipp legt nichts in den Warenkorb ("... ist heute aus."), und ein Gericht aus "Wie letztes Mal" oder einer früheren Bestellung wird nicht übernommen und in der Hinweiszeile genannt. Die offene Erfassung liest die Kennzeichen alle zwei Minuten neu, wenn die Dispo während des Tages ein Gericht abschaltet.

2026-10-16 == mySeat v6.53.1 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert: Speisekarte im Shop: Die Filter (Neu, Beliebt, Vegetarisch, Vegan) stehen nicht mehr in der Rubrikenleiste, sondern in einem kleinen Fenster, das ein Knopf "Filter" im Suchfeld öffnet (am Handy nur das Symbol). Der Knopf zeigt die Zahl der aktiven Filter, ein Tipp daneben oder Esc schließt das Fenster. Die Rubriken haben wieder den ganzen Platz.

2026-10-16 == mySeat v6.53.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Speisekarte im Shop: Filter-Schalter "Neu" und "Beliebt" neben "Vegetarisch" und "Vegan" (sie erscheinen nur, wenn es mindestens ein Gericht mit dem Kennzeichen gibt, ausverkaufte Gerichte zählen nicht). "Neu" und "Beliebt" zusammen zeigen Gerichte, die neu oder beliebt sind; mit Vegetarisch/Vegan müssen beide Bedingungen passen; sie wirken zusammen mit dem Suchfeld.

2026-10-16 == mySeat v6.52.0 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert: Alle Mails von mySeat laufen jetzt über die Absenderprofile (Newsletter > Absender): die Bewertungsanfrage nach einem Reservierungsbesuch (web/cron/send_feedback_requests.php), die Antwort auf Gäste-Feedback (web/ajax/feedback_action.php) und die Benachrichtigung ans Restaurant bei einer neuen Reservierung (bm_send_admin_mail) gingen bisher direkt über PHP mail() beziehungsweise nur über die globale SMTP-Einstellung; sie kommen jetzt vom Absender des Zwecks "Reservierung" (mit dessen Mailserver, wenn einer gespeichert ist), bei der Restaurant-Mail bleibt der Gast die Antwortadresse. Ohne gespeichertes Profil ändert sich nichts. Übrig bleiben die Willkommensmail für neue Backend-Benutzer (confirmation.class.php, info@openmyseat.com) und der Gmail-Weg im n8n-Workflow der Gruppenbestellung.
 * Neu: Einstellungen > Lieferservice, E-Mail-Adresse für Bestellungen: der Hinweis sagt jetzt, dass die Adresse nur noch die Benachrichtigung über neue Bestellungen empfängt und dass der Absender der Gästemails unter Newsletter > Absender eingestellt wird (mit Link).

2026-10-16 == mySeat v6.51.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Gratis-Extras mit Variantenauswahl. Ein Produkt mit Varianten (zum Beispiel "Hausgemachtes Brot" mit "Kräuter" und "Knoblauch") lässt sich als Gratis-Extra eintragen (Einstellungen > Lieferservice > Angebote, Gratis-Extra 1 bis 3): jede Variante erscheint im Warenkorb als eigener Auswahlpunkt ("Hausgemachtes Brot, Kräuter"), die Bestellung führt die Zeile "Hausgemachtes Brot, Kräuter (gratis)" für 0 EUR. Die Auswahl hat die Form "<Produkt>-<Variante>" und gilt im Shop, im Checkout und im Bestell-Chat. Produkte mit Zusatzgruppen bleiben als Gratis-Extra ausgeschlossen.

2026-10-16 == mySeat v6.50.4 == amadeushi - http://github.com/amadeushi/myseat

 * Korrigiert: Mails über den Mailserver (PHPMailer) hatten zwei Antwortadressen, wenn im Absenderprofil eine abweichende Antwortadresse stand: die Absenderadresse (die PHPMailer beim Setzen des Absenders selbst als Antwortadresse einträgt) und die gewählte. Jetzt steht nur noch die gewählte in der Kopfzeile Reply-To.

2026-10-16 == mySeat v6.50.3 == amadeushi - http://github.com/amadeushi/myseat

 * Korrigiert: Die Newsletter-Mails (Mailings und Automatiken) wurden von SpamAssassin mit 5,0 Punkten (der Schwelle) bewertet: die versteckte Vorschauzeile (display:none + opacity:0 + Schriftgröße 1px) zusammen mit der einzeiligen HTML-Mail löste die Regeln FONT_INVIS_* aus (je 2,5). Die vorschauzeile ist jetzt nur noch mit display:none und mso-hide versteckt, und die HTML-Mail hat nach jeder Tabellenzeile einen Zeilenumbruch. Im Test mit der Postmark-Spamprüfung: 0,0 Punkte.

2026-10-16 == mySeat v6.50.2 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert: Mails, die über den Mailserver (PHPMailer) gehen, bekommen eine Nachrichten-ID mit Zeit und der Domain der Absenderadresse (<JJJJMMTTHHMMSS.zufall@domain>) statt 32 zufälliger Zeichen; Spamfilter (SpamAssassin: FONT_INVIS_MSGID, -2,5 Punkte zusammen mit der versteckten Vorschauzeile eines Newsletters) lesen die zufällige ID als "maschinell erzeugt".
 * Geändert: Newsletter-Testmail: der HTML-Titel trägt jetzt denselben Zusatz "[Test] " wie der Betreff (SpamAssassin: HTML_TITLE_SUBJ_DIFF, -2,2 Punkte).

2026-10-16 == mySeat v6.50.1 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert: Mails über ein gespeichertes Absenderprofil mit eigenem Mailserver tragen jetzt die Domain der Absenderadresse in der Nachrichten-ID und im Begrüßungsnamen beim Mailserver (statt des technischen Servernamens), zum Beispiel <...@news.amadeus-hildesheim.de>. Alle anderen Mails bleiben unverändert.

2026-10-16 == mySeat v6.50.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Absender nach Zweck (Backend, Seite Newsletter, Tab "Absender"). Für Newsletter, Bestellung und Lieferung sowie Reservierung lässt sich je eine eigene Absenderadresse mit Anzeigename, Antwortadresse und eigenem Mailserver (SMTP: Server, Port, Verschlüsselung, Benutzer, Passwort) hinterlegen, dazu eine Testmail, die einen Fehler des Mailservers im Klartext zeigt. Die Mails gehen dann über das Postfach der Absenderadresse, damit Absender, DKIM und Domain zusammenpassen (eigener Ruf je Zweck, zum Beispiel hallo@news.<domain> für den Newsletter). Ohne gespeichertes Profil ändert sich nichts. Das Passwort wird verschlüsselt gespeichert und nie angezeigt. Neu: web/classes/shop_mail_sender.class.php, web/js/newsletter_sender.js; bm_send_guest_mail wählt das Profil über $m['purpose'] (news | order | reservation, ohne Angabe reservation), die Aufrufer der Shop- und Newsletter-Mails setzen den Zweck.

2026-10-13 == mySeat v6.49.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Schneller Checkout für Gäste, die schon einmal auf diesem Gerät bestellt haben: Lieferart und Zahlart der letzten Bestellung sind vorgewählt (localStorage amadeusLastV1), und sind alle Angaben da (Adresse im Liefergebiet, Name, Telefon, "so schnell wie möglich", Zahlart), zeigt der Checkout nur die Karte "Deine Angaben" mit Anmerkungsfeld und dem Bestellknopf; "Angaben ändern" öffnet das ganze Formular, ein unvollständiger Stand öffnet es nach wenigen Sekunden von selbst. Der Satz "Lieferung an ... / Abholung bei uns" über dem Knopf bleibt. Neue Gäste wählen Lieferart und Zahlart einmal bewusst (hervorgehobene Knöpfe).
 * Neu: Statusseite, Block "Falsch bestellt?": eine Bestellung im Status neu/angenommen, nicht online bezahlt, nicht in einer Tour, lässt sich einmal von Abholung in Lieferung (Adresse, Zone, Gebühr, Mindestbestellwert werden geprüft, Lieferzeit nicht früher als die Lieferzeit der Küche) oder von Lieferung in Abholung (Gebühr und Trinkgeld fallen weg) umstellen (op switch_mode, shop_order_guest_switch). Eintrag im Bestell-Log.

2026-10-13 == mySeat v6.48.3 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert: Checkout: Der Fortschrittsbalken nennt jetzt, was noch fehlt ("Fast geschafft – noch 3 Angaben: Name, Telefon, Zahlungsart"; möglich sind Lieferart, Lieferadresse, Zeit, Name, Telefon, Zahlungsart). Der Block "Bezahlung" ist, solange keine Zahlart gewählt ist (bei mehreren Möglichkeiten), wie die Lieferart hervorgehoben (goldener Rahmen, leichtes Pulsieren, ohne Bewegung bei reduzierter Animation) und fordert mit "Bitte wähle, wie du bezahlen möchtest." zur Wahl auf.

2026-10-13 == mySeat v6.48.2 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert: Checkout: Solange Lieferung oder Abholung noch nicht gewählt ist, stehen die beiden Möglichkeiten als zwei große, hervorgehobene Knöpfe da (goldener Rahmen, leichtes Pulsieren, ohne Bewegung bei reduzierter Animation), jeweils mit einer Zeile darunter: "an <Adresse>" bzw. "zu dir nach Hause" und "bei uns". Nach der Wahl wird daraus wieder die normale Umschaltleiste.
 * Geändert: Speisekarte: Eine mit "Liefert ihr zu mir?" geprüfte Adresse (Straße, Auswahl aus Vorschlägen oder what3words) zählt in diesem Besuch als Wahl von Lieferung; der Checkout fragt dann nicht noch einmal. Eine Wahl früherer Besuche zählt weiter nicht.

2026-10-13 == mySeat v6.48.1 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert: Checkout: Die Lieferart eines früheren Besuchs wird nicht mehr übernommen, damit niemand aus Versehen abholt, obwohl er liefern lassen wollte. Im Checkout ist weder Lieferung noch Abholung vorgewählt, bis der Gast klickt (oder auf der Speisekarte in diesem Besuch geklickt hat); bis dahin bleibt der Bestellknopf gesperrt und die Adressfelder sind verborgen.
 * Neu: Über dem Bestellknopf steht ein deutlicher Satz: "Abholung bei uns. Du holst dein Essen selbst ab, wir liefern nicht." oder "Lieferung an <Adresse>", mit "ändern" zurück zur Auswahl.

2026-10-13 == mySeat v6.48.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Telefonerfassung: bei einer Anruferin mit bereitliegendem Stempelgutschein steht in der Kundenkarte der Knopf "Stempelgutschein einlösen (-x EUR, bis TT.MM.JJJJ)". Der feste Betrag wird abgezogen (ab einem Warenwert in Höhe des Gutscheins), der Gutschein ist danach verbraucht und wird bei einer Stornierung wieder frei. Rabatt und Gutschein schließen sich aus; der Server prüft Nummer, Gültigkeit und Warenwert noch einmal.
 * Geändert: Checkout: keine Zahlart ist mehr vorausgewählt (bei mehreren Möglichkeiten); der Knopf bleibt gesperrt, bis gewählt ist. Klarere Texte: "Jetzt online bezahlen", "Mit Karte bei Lieferung/Abholung bezahlen". Der Knopf heißt weiter "Zahlungspflichtig bestellen".
 * Neu: Statusseite einer nicht bezahlten Online-Bestellung: "Lieber vor Ort zahlen?" mit den Knöpfen Bar und Karte bei Lieferung/Abholung (nach Einstellung). Die offene Mollie-Zahlung wird storniert, die Bestellung geht danach wie eine Bar- oder Kartenbestellung an die Küche; ist die Zahlung schon angekommen oder läuft sie gerade, ändert sich nichts.

2026-10-12 == mySeat v6.47.1 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Ein Uber-Eats-Bon, der nicht gelesen werden konnte (Fehler bei OpenAI/n8n), wird alle 2 Minuten erneut gelesen, solange er jünger als 45 Minuten ist (so lange nimmt die automatische Übernahme einen Bon als frisch an). Das machen die offenen Seiten "Bestellungen" und "Küche" selbst (op uber_retry, ein Versuch pro Minute); zusätzlich gibt es web/cron/uber_retry.php für einen Cron alle 2 Minuten (gleicher Schlüssel wie die anderen Crons, optional).
 * Neu: Roter Balken auf "Bestellungen" und in der Küche, solange ein Bon der letzten 3 Stunden keine Bestellung geworden ist: nicht gelesen, Zahlen stimmen nicht, oder gelesen aber trotz automatischer Übernahme nicht übernommen (mit dem Grund).

2026-10-12 == mySeat v6.47.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Uber-Eats-Bons haben jetzt einen zweiten Leser. Wenn n8n/OpenAI den Bon nicht lesen kann (zum Beispiel ein Serverfehler 500 bei OpenAI), liest mySeat ihn direkt mit Claude von Anthropic (Schlüssel des Bestell-Chats, Modell claude-sonnet-5-5, Einstellung uber_claude_model). Die Antwort läuft durch dieselbe Prüfung wie bisher (Summen, Zahlart, Frische); als Lesestufe steht "claude" am Bon. Abschalten mit uber_claude_fallback = 0.
 * Neu: Bestellungen, Backend: "In Lieferung umwandeln" bei einer offenen Abholung (nicht online bezahlt). Das System sucht die Adresse und die Zone und addiert die Liefergebühr der Zone zur Summe; es lehnt ab bei einem Gutschein nur für Abholung, einem Warenwert unter dem Mindestbestellwert der Zone und einer Adresse außerhalb der Zonen. Eintrag im Bestell-Log.

2026-10-12 == mySeat v6.46.3 == amadeushi - http://github.com/amadeushi/myseat

 * Korrigiert: Die weiße Kontur von Zeus war im Bild selbst unterbrochen (Ohr oben rechts, Schulter unten links), nicht erst durch den runden Rahmen. Für die Abzeichen gibt es jetzt ein eigenes Bild (order/zeus_badge.png) mit lückenloser weißer Kontur und etwas Rand; Zeus als Stempel, Fahrer auf der Karte und in den Mails bleibt unverändert.

2026-10-12 == mySeat v6.46.2 == amadeushi - http://github.com/amadeushi/myseat

 * Korrigiert: Beim runden Zeus-Abzeichen schnitt der Kreis die Ecken des Bildes ab, das Ohr oben rechts und die Schulter unten links verloren dadurch die weiße Kontur. Das Bild sitzt jetzt weiter innen, die Abzeichen sind etwas größer (72 px im Warenkorb und auf der Statusseite, 56 px beim Dank für die Bewertung).

2026-10-12 == mySeat v6.46.1 == amadeushi - http://github.com/amadeushi/myseat

 * Geändert: Zeus im leeren Warenkorb, über dem Titel der Statusseite und beim Dank für die Bewertung sitzt in einem runden Abzeichen mit goldenem Ring und weichem Schein statt mit Umriss-Glow. Das Bild ist eine Büste, die oben und unten am Bildrand endet; der Glow am Umriss endete dort in einer geraden Linie. Im Warenkorb 64 statt 56 px. Zeus als Stempel und als Fahrer auf der Karte bleiben unverändert.

2026-10-12 == mySeat v6.46.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Der Abschlussbildschirm nach einer Reservierung (api/process_booking.php) ist neu aufgebaut, ein Aufbau für drei Antworten: bestätigt, Anfrage (Antwort innerhalb von 24 Stunden) und Warteliste. Das weiße Restaurant-Logo steht oben, dann die Zusage als Satz mit Vornamen ("Danke, Anna. Dein Tisch wartet." / "Bis morgen, Anna." / "Bis später, Anna."), Datum, Uhrzeit, Personen, Buchungsnummer, "Was jetzt passiert" (Bestätigungsmail, Erinnerung am Vortag auch per SMS, der Tag selbst), "In den Kalender" und "Mit Mitgästen teilen", vier aufklappbare Fragen ("Wo parke ich?", "Wie komme ich hin?", "Geht es barrierefrei?", "Verspätest du dich?"), die Karten, die Frage nach Neuigkeiten und die Unterschrift. Deutsch und Englisch; die Haltezeit des Tisches wird bewusst nicht genannt.
 * Neu: Zeus, das Maskottchen von Amadeus Delivery, steht auf der Bestellstatusseite über dem Titel und als kleiner Gruß neben der Schlusszeile der Mails zur Bestellung (Bestellbestätigung, Feedback-Mail, Stempelmails, Gutscheinmails). Reservierungen und Bestätigungen von Anmeldungen bleiben ohne Zeus.
 * Korrigiert: "Dein Team vom ..." auch in der Bestellbestätigung (HTML und Text).

2026-10-12 == mySeat v6.45.1 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Das kleine Logo (braun, 110 px) steht in der Kopfzeile aller Mail-Vorlagen statt des Namens in Großbuchstaben: Reservierungsbestätigung, Hinweis ans Team (neben dem Status), Feedback-Mails, Bestellbestätigung, Stempel- und Kontomails (web/classes/mail_logo.class.php). Ohne bekannte Adresse erscheint wie bisher der Name als Text.
 * Neu: Newsletter: "höchstens 2 Mal im Monat" steht jetzt in allen Einwilligungstexten (Kasse, Konto, Chat, Widget, Verwaltungsseite) und wird eingehalten: Wer in den letzten 30 Tagen schon 2 Neuigkeiten-Mails (Mailings und Automatiken der Sparte Neuigkeiten) bekommen hat, wird übersprungen ("Limit: 2 Mails im Monat"); die Begrüßungsmail ist ausgenommen, zählt aber mit.
 * Geändert: Die Statusmail zu einem neuen Stempel (aus einer Bestellung oder von Hand als Kulanz gutgeschrieben) geht als Information zur Vertragsabwicklung an jeden mit E-Mail-Adresse, ohne Newsletter-Zustimmung. Sie enthält nur den Stand der Karte, die Gültigkeit und den Hinweis, dass es eine Information ist: kein Knopf, kein Angebot. Erinnerungen und Anreize bleiben Automatiken mit bestätigter Zustimmung. Behoben: "Gast benachrichtigen" beim Kulanzstempel im Kundenbackend meldete "benachrichtigt", schickte aber ohne Zustimmung nichts.

2026-10-12 == mySeat v6.45.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Einwilligung für Stempel-Erinnerungen und Newsletter an den richtigen Stellen. Statusseite der Bestellung: unter der Stempelkarte die Frage "Soll ich dir Bescheid geben?" mit zwei gleich großen Antworten (Ja / Nein danke; nach "Nein danke" 90 Tage keine neue Frage); nur für angemeldete Gäste mit E-Mail-Adresse (neue API-Aktion nl_ask, Quelle "status"). Bestellablauf: das Stempel-Kästchen steht jetzt direkt unter der Stempelkarte, das Newsletter-Kästchen nennt konkret, was kommt. Chat: Antworten "Ja, ..." und "Nein danke", die Frage nennt nur, was noch offen ist.
 * Neu: Reservierungs-Widget: das Newsletter-Kästchen steht im eigenen Block "Optional", getrennt von den AGB; auf der Bestätigungsseite nach der Buchung gibt es für alle ohne Zustimmung die Frage "Ab und zu Neuigkeiten vom Restaurant?" (Knopf statt Kästchen; api/newsletter_ask.php, die Adresse kommt aus der Buchung in der Sitzung, Quelle "widget_after").
 * Neu: Bestätigung nicht verlieren: nach jedem Ja steht "Fast fertig, wir haben eine Mail an ga***@... geschickt" mit Spam-Hinweis und "Mail erneut senden" (Statusseite, Widget, Kundenkonto). Der Betreff der Bestätigungsmail nennt, worum es geht ("Bitte bestätige: Stempel-Erinnerungen vom Amadeus").
 * Geändert: Die Texte der beiden Einwilligungen stehen zentral (shop_nl_consent_text) und werden genau so im Nachweis gespeichert; das Widget speichert seinen angezeigten Text. Die Mail zu jedem neuen Stempel ist reine Information ohne Knopf und Angebot, Erinnerungen laufen nur über die Automatiken (beides bleibt an die bestätigte Zustimmung gebunden).

2026-10-12 == mySeat v6.44.1 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Bestellseite am Desktop (ab 960 px): Das Produktfenster ist 920 statt 640 px breit, die Pflichtgruppen stehen als Formularzeilen (Titel und Pflicht-Hinweis links, Auswahl rechts), die Extras zeigen mehr Karten pro Reihe (bis zu 6, bei langen Namen 3) und etwas niedrigere Karten. Beim Grillfleisch schrumpft der Inhalt um rund ein Fünftel; lange Wörter werden getrennt statt mitten im Wort umgebrochen. Auf dem Handy unverändert.
 * Neu: Newsletter-Editor: Block "Logo" (kleines Logo in der Markenfarbe, 110 px, links, führt zum Shop; order/mail/logo-mail.png).
 * Korrigiert: Deutsche Grußformeln und Texte mit der Marke: "Dein Team vom Amadeus", "Neuigkeiten vom Amadeus" (Newsletter-Mails, Bestätigungsmail, Konto-Anmeldung, Stempelmails und öffentliche Newsletter-Seiten). Doppelten Zweig der Antwortseite "Ja, gerne weiter" entfernt.

2026-10-12 == mySeat v6.44.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Newsletter, Schritt 4 (Automatiken). Neuer Reiter "Automatiken" auf der Seite "Newsletter" (p=14) mit sechs Automatiken, alle zunächst aus (Einschalten mit zweitem Tipp): Begrüßungsmail mit persönlichem, einmaligem Gutschein (an die E-Mail-Adresse gebunden, nicht für importierte Gäste), Stempelkarte fast voll, Stempel laufen ab, Gutschein läuft ab, "Wir vermissen dich" (optional mit Gutschein, danach 180 Tage Pause) und "Noch Interesse?" (nach langer Inaktivität eine Frage, ohne Antwort in 30 Tagen werden die Neuigkeiten ausgeschaltet). Jede Mail wird im Block-Editor bearbeitet; neue Platzhalter {gutschein}, {gutschein_wert}, {gutschein_bis}, {gutschein_ab}, {stempel_stand}, {stempel_fehlen}, {stempel_ziel}, {stempel_bis}, {halten}.
 * Neu: Regeln: nur mit bestätigter Zustimmung der jeweiligen Sparte, höchstens eine automatische Mail je Gast in 7 Tagen (Begrüßungsmail ausgenommen), jede Mail wird vor dem Versand reserviert (tp_shop_nl_auto_log, nie doppelt), Abmelde-Link in jeder Mail. Aktivität = letzte Bestellung oder Reservierung mit derselben Adresse. Die Automatiken laufen über den Cron web/cron/send_newsletter.php und bei offener Seite. order/newsletter.php hat die Antwortseite "Ja, gerne weiter".

2026-10-12 == mySeat v6.43.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Newsletter, Schritt 3 (Editor und Versand). Die Seite "Newsletter" (p=14) hat die Reiter "Abonnenten" und "Mailings". Im Block-Editor (Überschrift, Text mit Fett/Kursiv/Liste/Link, Bild mit Upload, Button, Box, Trenner; verschieben, entfernen, automatisches Speichern) entsteht ein Mailing; Vorschau am Computer und Handy, Testmail, Platzhalter {vorname|Gast}, {name}, {abmelden}. Die fertige Mail baut der Server aus den Blöcken, Text und Links werden bereinigt.
 * Neu: Versand über eine Warteschlange (tp_shop_nl_campaigns, tp_shop_nl_queue) an alle mit bestätigten Neuigkeiten: Start mit zweitem Tipp, danach ist der Inhalt gesperrt; Pakete zu 10 Mails pro Minute bei offener Seite, 30 pro Minute mit dem neuen Cron web/cron/send_newsletter.php (Schlüssel wie bei den anderen Crons). Vor jeder Mail wird die Einwilligung erneut geprüft, jede Mail geht höchstens einmal raus, Abbrechen und Fortschrittsanzeige. Jede Mail hat Abmelde-Link und List-Unsubscribe mit einem Tipp (schaltet nur die Neuigkeiten aus). Kein Tracking.
 * Geändert: bm_send_guest_mail gibt jetzt zurück, ob die Mail abgeschickt wurde, und nimmt zusätzliche Kopfzeilen entgegen.

2026-10-12 == mySeat v6.42.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Newsletter, Schritt 2 (Import). Auf der Seite "Newsletter" (p=14) gibt es "Liste importieren": Datei (CSV, Excel-Export, Liste, "Name <mail>") wählen oder einfügen, mit E-Mail und Name je Zeile. Erkennt Trennzeichen, UTF-8 und Windows-Umlaute sowie Spalten Vorname/Nachname. Zwei Modi: ohne Nachweis (Adressen werden nur gesperrt abgelegt, keine Mail bis zur Bestätigung durch den Gast) oder mit dokumentierter Einwilligung (Herkunft und Haken Pflicht, die Bestätigung des Inhabers steht mit Datei, Datum und Benutzer im Nachweis jeder Adresse).
 * Neu: Duplikatprüfung vor dem Import: doppelte Adressen in der Datei und in der Liste (Groß-/Kleinschreibung und +Zusatz zählen als gleich), bereits angemeldete, wartende und gesperrte Adressen werden übersprungen, Abgemeldete werden nie wieder aufgenommen, ungültige Zeilen werden aufgelistet. Die Vorschau ("Liste prüfen") zeigt Zähler und Beispielzeilen, der Import folgt derselben Prüfung. Importe lassen sich unter "Bisherige Importe" zurücknehmen.

2026-10-12 == mySeat v6.41.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Newsletter, Schritt 1 (Einwilligung). Eine Liste mit zwei Sparten: Neuigkeiten vom Restaurant und Stempelkarten-Erinnerungen. Aufgenommen wird nur, wer per Mail bestätigt (Double-Opt-in); die Bestätigungsseite zeigt zuerst nur einen Knopf, damit Mail-Programme nicht von selbst bestätigen. Jede Anfrage, Bestätigung, Änderung und Abmeldung steht mit Zeit, IP, Browser, Quelle und angezeigtem Text im Nachweis (tp_shop_consent_log); Nachweis 3 Jahre nach Abmeldung, unbestätigte Anfragen 30 Tage. Grenzen: 3 Bestätigungsmails je Adresse und Tag, 10 Anfragen je Besucher und Stunde.
 * Neu: Haken im Bestellablauf (Stempel-Haken nur mit Konto), im Chat nach der Bestellung, im Kundenkonto (neuer Reiter "Mails"), im Reservierungs-Widget (neuer Text, Deutsch und Englisch) und bei der Eingabe im Backend. Öffentliche Seite order/newsletter.php zum Bestätigen, Verwalten und Abbestellen. Neue Backend-Seite "Newsletter" (p=14) mit Zählern, Suche, Nachweis und Löschen samt Nachweis. Alte Reservierungs-Haken ohne Bestätigung bleiben gesperrt.
 * Geändert: Die Stempel-Statusmail ("Dein Stempel x von 5") geht nur noch an bestätigte Abonnenten der Stempel-Erinnerungen; die Gutschein-Mail geht weiter an alle.

2026-10-12 == mySeat v6.40.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Einstellungen > Lieferservice (p=6&q=10) nach einem UI-Audit neu geordnet und lesbarer gemacht. Sieben Gruppen (Allgemein, Zeiten, Zahlung, Gebiete und Adressen, Fahrer, Gäste, Anbindungen) mit klebender Navigation, die dem Scrollen folgt. Zusammengehöriges steht zusammen: alle Zeiten in einer Gruppe, Mollie bei der Zahlung, Google und what3words bei den Adressen; Feedback-Mail und Straßenvorschläge nicht mehr unter Stempelkarte; der veraltete Uber-Text ("Auslesen folgt") ist erneuert; aus "(Test)" wurde der Chip "in Erprobung".
 * Neu: Ein "Einstellungen speichern"-Knopf klebt unten am Bildschirm und sichert alle Felder des Hauptformulars (technisch ein leeres Formular shop-form, die Felder tragen form="shop-form", dieselben 50 Felder wie vorher). Daneben steht die Zahl der ungespeicherten Änderungen, beim Verlassen mit offenen Änderungen fragt der Browser nach. Bereiche mit eigenem Speichern (Mollie, Google, what3words, Uber, Zeiten, Ausnahmen, Gebiete, Fahrer, Stadtteile) sind abgesetzt und nennen im Knopf, was sie speichern.
 * Neu: Hilfetexte mindestens 14 px, eine Zeile sichtbar und der Rest hinter "Mehr dazu"; kurze Labels, Einheiten neben dem Feld (Min., EUR, Tage), breite Felder für Schlüssel, Status des Anthropic-Schlüssels als Chip. Pi-Schlüssel, n8n-Geheimnis und Sipgate-URL sind verdeckt mit "Anzeigen" und "Kopieren". Alle Knöpfe und Felder mindestens 40 px hoch, lange Schlüssel brechen um.

2026-10-12 == mySeat v6.39.9 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Küchenmonitor und Fahrerkarte: der Link "Disposition" ist das Symbol der Bestellübersicht (Tafel mit drei Spalten, aria-label und Tooltip).
 * Fix: Küchen-Pi (tools/kitchen-pi): Kommt das WLAN nach dem Start später (Router fährt nach einem Stromausfall noch hoch; NetworkManager-wait-online wartet höchstens 60 Sekunden), zeigte der Browser eine Fehlerseite. kiosk.sh öffnet jetzt zuerst die lokale Seite kitchen-wait.html ("Warte auf das Netzwerk ..."), die den Server alle 3 Sekunden abfragt und erst bei Antwort zum Küchenmonitor wechselt. Die Datei kommt neben kiosk.sh nach /home/hamun/; fehlt sie, startet der Browser direkt wie vorher.

2026-10-12 == mySeat v6.39.8 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Das Pause-Menü von Lieferung und Abholung (Disposition und Bestellungen) schließt jetzt auch, wenn man den Schalter noch einmal antippt; der Schalter bleibt dabei an und die Pause startet nicht. Ein weiterer Tipp öffnet das Menü wieder.

2026-10-12 == mySeat v6.39.7 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Bestellungen (Backend, p=9) nach dem Muster der Disposition: Die Links der Leiste sind Symbole mit aria-label und Tooltip (Bestellung erfassen, Disposition, Küchenbildschirm, Tagesbericht, Bestellseite ansehen, Werkzeuge); Disposition und Küchenbildschirm stehen jetzt direkt in der Leiste statt im Werkzeuge-Menü (dort bleiben Test-Bestellungen und Speisekarte). Die Pause-Schalter für Lieferung und Abholung sind schmaler; die Dauer wird erst beim Ausschalten in einem kleinen Menü gefragt (15 Min, 30 Min, 1 Std, 2 Std, bis ich sie aufhebe), wieder einschalten nimmt sofort an. "Abbrechen" im Dialog ist ein Kreuz.

2026-10-12 == mySeat v6.39.6 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Küchenmonitor, Kopfleiste nach dem Muster der Disposition: Spalten (mit Zahl), Zwei Zeilen, Erledigt (mit Zähler der erledigten Bestellungen) und Bon bei Fertig sind Symbol-Buttons mit Tooltip (Zustand) und aria-label; die Leiste ist in Ansicht (Spalten, Zeilen, Erledigt), Einstellungen (Ton, Bon bei Fertig) und System (Neu laden, Vollbild, Disposition) gruppiert. "Disposition" und die Ablauf-Buttons der Karten (Fertig, Lieferzettel, Küchenbon) bleiben mit Text.

2026-10-12 == mySeat v6.39.5 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Uber Eats Import: Ein Bon, auf dem das Trinkgeld unter "Gezahlter Betrag" gedruckt ist (und nicht darin enthalten), wurde nicht übernommen, weil die Summenprüfung das Trinkgeld zur Summe addiert hat (34,90 statt 32,90 EUR) und den Bon zur manuellen Prüfung zurückhielt. Die Prüfung akzeptiert jetzt beide Varianten (Trinkgeld im Betrag enthalten oder darunter gedruckt; ein falscher Endbetrag wird weiter abgelehnt). Steht das Trinkgeld darunter, zählt es beim Import zur Bestellsumme, wie bei den eigenen Bestellungen.

2026-10-12 == mySeat v6.39.4 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Disposition, Kopfleiste: Ton (Lautsprecher-Symbol) und "Bon bei Annahme" (Druckersymbol, gold = an) sind Symbol-Buttons mit Tooltip und aria-label. Die Leiste ist in drei Gruppen geordnet: Annehmen (Lieferung, Abholung), Einstellungen und Aktionen (Ton, Bon bei Annahme, Heute aus, Lieferando-PDF), Ansichten rechts (Fahrerkarte, Küchenbildschirm, Bestellungen, Tagesbericht, Vollbild).
 * Neu: Die Pause-Schalter für Lieferung und Abholung sind schmaler. Die Dauer wird nicht mehr in einer Auswahlliste daneben gezeigt, sondern erst beim Ausschalten in einem kleinen Menü darunter gefragt (15 Min, 30 Min, 1 Std, 2 Std, bis ich sie aufhebe); Klick daneben oder Esc bricht ab. Wieder einschalten nimmt sofort an. Während der Pause steht "bis 19:45" neben dem Schalter.

2026-10-12 == mySeat v6.39.3 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Fahrerkarte und Disposition: Buttons, die nur ein Werkzeug oder ein Schließen sind, sind jetzt Symbole (aria-label und Tooltip bleiben). Fahrerkarte: Spuren, Liefergebiete, Fahrauftrag, Vollbild und "Alles zeigen" sowie die Schließen-Kreuze der Detailkarten und des Fahrauftrag-Dialogs. Disposition: Schließen/Abbrechen in den Panels (Adresse, Zeit, Fahrer, Nochmal zustellen) und im Dialog "Heute aus", dazu "Karte" in der Zeile "Unterwegs". Die Buttons des Ablaufs (Annehmen, Ablehnen, Fertig, Abgeholt, Geliefert, Stornieren, Zuteilen, Zurück in den Pool ...) bleiben mit Text.

2026-10-12 == mySeat v6.39.2 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Druckdienst (Pi, tools/kitchen-pi/print-agent.py): Wird ein Bon mittendrin abgeschnitten (ein Gericht fehlt auf dem Zettel), liefert er jetzt die Spuren dazu. Vor und nach jedem Bon auf dem USB-Drucker (Epson TM-m30II) wird der Druckerstatus abgefragt (offline, Papierende, Fehler, dazu die Rohwerte s1/s2/s4) und gewartet, bis der Drucker fertig ist; das Protokoll nennt außerdem eine Kurzprüfsumme (sha1) jedes Bons. Die zuletzt gesendeten 40 Bons liegen als Dateien unter /var/tmp/bon-agent/job-<Nr>.bin, so lässt sich mit dem Papier vergleichen, was ankam. Der Bon selbst und der Transport sind unverändert. (Bei dem gemeldeten Fall war der Bon vollständig erzeugt und wurde ohne Fehler übertragen; die Ursache liegt im Drucker.)

2026-10-12 == mySeat v6.39.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Disposition: Adresse bearbeiten und "Nochmal zustellen": passen mehrere Adressen (zum Beispiel bei Lieferando-Bestellungen ohne Postleitzahl; die Treffer unterscheiden sich oft im Straßennamen, eine ergänzte PLZ half deshalb nicht), erscheinen die Vorschläge als Knöpfe wie in der Telefonannahme. Ein Tipp übernimmt Straße und PLZ des Treffers und speichert sofort; die Position des gewählten Treffers wird direkt benutzt (neue Felder pick_lat/pick_lng, Zone wird dafür geprüft).

2026-10-12 == mySeat v6.39.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Disposition: Zeit einer Bestellung ändern. Bei Bestellungen, die noch nicht fertig sind (neu, angenommen, wird gekocht; nicht in einer Tour), gibt es an der Karte und in der Küchenzeile ein Uhr-Symbol. Es öffnet ein Feld, in dem die Ankunftszeit beim Gast (bei Abholung die Abholzeit) mit -10/-5/+5/+10/+15 Minuten oder einer Uhrzeit geändert wird; darunter steht, wann die Küche ausgibt. Küchenmonitor und Disposition errechnen die Ausgabezeit daraus. Eine Bestellung mit Wunschzeit behält ihre Art (scheduled_at), die anderen bekommen eine neue eta_at. Jede Änderung steht im Bestell-Log (Ereignis "due").
 * Neu: Fahrzeit pro Lieferung. Im selben Feld lässt sich die Fahrzeit zum Gast (5 bis 30 Minuten, "Standard" setzt zurück) für diese eine Bestellung setzen, wenn die pauschale Fahrzeit der Einstellungen (kitchen_drive_min) nicht passt, zum Beispiel bei nahen Zielen. Die Ankunftszeit bleibt, nur die Ausgabezeit der Küche verschiebt sich. Gilt auf dem Küchenmonitor, in der Disposition, in der Fahrer-Ansicht "bald fertig" und in der Tourplanung. Neue Spalte tp_shop_orders.drive_min (NULL = Standard, wird beim ersten Aufruf angelegt); Log-Ereignis "drive".

2026-10-12 == mySeat v6.38.7 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Bestellseite: die Hervorhebung der Kategorie war um eine Stelle verschoben (ein angeklickter Eintrag wurde erst markiert, wenn man den nächsten anklickte). Die Schwelle kommt jetzt aus dem scroll-margin-top der Kategorie (dort landet ein Klick), und ein Klick markiert sofort und bleibt markiert, bis der Gast selbst scrollt (auch wenn die Seite zu Ende ist, bevor die Kategorie oben ankommt).

2026-10-12 == mySeat v6.38.6 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Bestellseite: die Hervorhebung der Kategorie springt beim Zurückscrollen wieder auf die erste Kategorie (vorher blieb zum Beispiel "Salate" markiert, weil oben auf der Seite keine Kategorie im Beobachtungsband lag). Aktiv ist die letzte Kategorie, deren Oberkante die Leiste erreicht hat; am Seitenende die letzte.
 * Fix: Bestell-Chat: die Warteanimation rutscht in der Chatblase nicht mehr unter die Eingabeleiste und verschiebt die Ansicht nicht mehr; der Chat scrollt ans Seitenende, wo die Animation direkt über der Leiste steht.

2026-10-12 == mySeat v6.38.5 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Bestell-Chat: optionale Auswahlgruppen eines Gerichts (zum Beispiel bei Salat oder Pizza) werden nicht mehr einzeln durchgefragt. Nach den Pflichtangaben kommt eine einzige Frage "Noch Extras dazu (Gruppen)?" mit "Nein, so passt es" (Gericht liegt sofort im Warenkorb) und "Ja, Extras wählen" (danach wie bisher Gruppe für Gruppe). Schon im Satz genannte Extras werden weiter übernommen.

2026-10-12 == mySeat v6.38.4 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Bestell-Chat: Gerichte, die in einer Schaufenster-Kategorie (Bestseller, Beliebt, Empfehlung, Favoriten, Top 10, Aktion, Angebot) doppelt stehen und auch in einer normalen Kategorie vorkommen, erscheinen im Chat nur noch dort. Die KI fragt dadurch nicht mehr, aus welcher Kategorie ein Gericht sein soll. Gerichte, die nur im Bestseller stehen, bleiben; die Bestellseite ist unverändert.

2026-10-12 == mySeat v6.38.3 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Bestell-Chat mit KI: Pflichtangaben, die der Gast schon im Satz genannt hat (zum Beispiel "Schnitzel mit Pommes und Zigeunersauce"), werden übernommen und nicht noch einmal abgefragt. Die KI prüft die Gerichte mit get_product und gibt Größe und genannte Auswahl an start_guided mit; die Knöpfe fragen nur noch, was wirklich fehlt (zum Beispiel die Fleischsorte). Sind alle Pflichtangaben genannt, kommt das Gericht sofort in den Warenkorb.

2026-10-12 == mySeat v6.38.2 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Bestell-Chat: Etwas vergessen, kurz vor dem Bestellen: in der Zusammenfassung gibt es "Etwas ergänzen"; danach führt "Zur Kasse" sofort zur Zusammenfassung zurück (Name, Nummer, Adresse, Zahlung, Gutschein und die Zeit, solange sie noch möglich ist, bleiben; ein gewähltes Gratis-Extra wird nicht noch einmal gefragt). Mit KI steht unter der Zusammenfassung ein Eingabefeld "Noch etwas vergessen?": ein Satz legt Gerichte nach oder setzt einen Wunsch auf ein Gericht im Warenkorb (neues Werkzeug set_note), danach erscheint die Zusammenfassung erneut mit der neuen Summe. Wünsche stehen in der Zeile des Chats und auf dem Küchenbon; die Rückmeldung des Servers nennt auch "Geändert: ...".

2026-10-12 == mySeat v6.38.1 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben: Bestell-Chat mit KI: Haiku 5.5 denkt standardmäßig, das Denken verbrauchte das ganze Limit (stop_reason max_tokens), es kam weder Text noch Werkzeugaufruf, und der Chat zeigte ein leeres "Okay." und schrieb es in den Verlauf. Jetzt: niedriger Denkaufwand (output_config effort low), 1500 statt 700 Tokens, eine abgeschnittene, abgelehnte oder leere Antwort fällt auf die Wortsuche zurück und erscheint in der Liste "Chat-Gespräche zum Ansehen".
 * Neu: Bestell-Chat: Was im Warenkorb gelandet ist, schreibt immer der Server dazu ("Dazugekommen: ...", "Entfernt: ..."), unabhängig vom Text des Modells; die Zeile steht auch im Verlauf der KI. Markdown des Modells (Sternchen, Überschriften) wird entfernt, eindeutige Gerichte legt die KI sofort hinein.
 * Geändert: Bestell-Chat mit KI: Die Speisekarte klappt nicht mehr nach jeder Nachricht auf; nach der Wahl Lieferung oder Abholung und nach jeder KI-Antwort steht nur noch ein Knopf "Speisekarte ansehen" (mit "Zur Kasse" und "Warenkorb ändern", wenn etwas im Warenkorb liegt). Ohne KI bleibt der Ablauf mit Kategorien.

2026-10-12 == mySeat v6.38.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Disposition: Knopf "Gerichte heute aus" (durchgestrichener Teller, roter Zähler): Liste aller Gerichte mit Suchfeld und einem Schalter pro Gericht; ein ausgeschaltetes Gericht zeigt die Bestellseite als "Heute leider aus", es lässt sich nicht bestellen (auch nicht aus einem vollen Warenkorb, Favoriten oder dem Chat), am nächsten Tag ist es von selbst wieder da (neue Spalte sold_out_on).
 * Neu: Bestellseite und Chat: Marken "Beliebt" (die sechs am häufigsten bestellten Gerichte der letzten 30 Tage, mindestens fünf Bestellungen, ohne Getränke, höchstens stündlich neu berechnet) und "Neu" (im Menü-Editor in den letzten 21 Tagen angelegt, neue Spalte added_at); im Chat als "(beliebt)" und "(neu)", die KI darf beides empfehlen.
 * Neu: Bestell-Chat: Gutscheincode in der Zusammenfassung (prüfen, ändern, entfernen; Rabatt in der Summe und auf der Bestellung; höchstens acht Versuche pro Gespräch).
 * Geändert: Bestellseite (Desktop): Der Chat-Knopf endet bündig mit der rechten Kante der Warenkorb-Spalte, ebenso das Chat-Fenster.

2026-10-11 == mySeat v6.37.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Bestell-Chat: Freie Sätze mit KI. Im Chat darf der Gast schreiben, was er möchte ("zwei Salami und eine Cola"); Claude Haiku (Anthropic) versteht den Satz und darf nur feste Werkzeuge nutzen (Gericht ansehen, in den Warenkorb legen, ändern, entfernen, Knopfauswahl für fehlende Pflichtangaben starten, Team rufen). Preise, Liefergebiet und die Bestellung bleiben beim Server, bestellt wird nur mit dem Tipp des Gastes auf "Verbindlich bestellen"; Name, Adresse und Nummer gehen nicht an den Dienst. Ohne Schlüssel, bei Störung oder über dem Tageslimit sucht der Chat wie bisher nur in der Speisekarte. Einstellungen im Backend (Lieferservice > Bestell-Chat): Schalter, Schlüssel (verschlüsselt gespeichert), Arbeitsbereich (Workspace-ID), Aufrufe pro Tag. Die KI fragt bei Unsicherheit kurz nach, statt zu raten.
 * Neu: Bestell-Chat: Chat-Blase auf dem Desktop (Bestellseite, ab 1024 px Breite) mit abgeglichenem Warenkorb in beide Richtungen; Zusammenfassung der Auswahl in kompakten Pillen, lange Gerichtelisten mit "Mehr anzeigen"; die Ansicht beginnt nach einer Bestellung oder "Neue Bestellung" neu; Warteanimation während der Antwort.
 * Neu: Backend: Liste "Chat-Gespräche zum Ansehen" (Anruf-Bitten bei Allergien oder Beschwerden, mögliche Missverständnisse der KI).
 * Barrierefreiheit und Robustheit (Audit): Antwortknöpfe kommen nach einem Verbindungsfehler zurück, Tastaturbedienung und Esc in der Chat-Blase, Sprecher für Screenreader, einzeilige Kopfleiste auf schmalen Handys, Schrift in rem, seitliche Sicherheitsabstände, weniger doppelte Berechnungen auf dem Server.

2026-10-11 == mySeat v6.36.2 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Bestellseite: fester Knopf "Per Chat bestellen" unten rechts (nur bei eingeschaltetem Bestell-Chat, auf dem Handy über der Warenkorb-Leiste); der Link in der Kopfzeile entfällt.
 * Neu: Der Warenkorb wird zwischen Bestellseite und Bestell-Chat abgeglichen: der Knopf nimmt den Warenkorb mit in den Chat (Preise und Artikel werden neu geprüft, Lieferart wird übernommen), der Link "Speisekarte" im Chat nimmt den Chat-Warenkorb zurück, nach einer Chat-Bestellung wird der Warenkorb der Bestellseite geleert. Es gilt die Seite, die zuletzt verlassen wurde.

2026-10-11 == mySeat v6.36.1 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Bestell-Chat: "Wie letztes Mal" auf der ersten Frage für angemeldete Gäste mit früherer Bestellung (letzte Bestellung in den Warenkorb, Adresse, Name und Nummer mit einem Tipp bestätigen); Knopf "Anrufen" oben im Chat und in Nachrichten, bei denen ein Mensch gebraucht wird (Allergiehinweis, Fehler, keine Zahlungsart).
 * Behoben: Bestell-Chat: Eine Chat-Bestellung wurde dem Kundenkonto nicht zugeordnet, wenn der Gast sich per E-Mail angemeldet hatte; die bestätigte E-Mail geht jetzt mit der Bestellung.

2026-10-11 == mySeat v6.36.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Bestell-Chat (Test) unter /order/chat.php, Einstellung "Bestell-Chat (Test)" im Backend (standardmäßig aus, Mitarbeiter sehen die Seite zum Testen). Gäste bestellen in einem geführten Gespräch mit Antwortknöpfen: Gericht (zuerst Pflichtangaben, dann optionale Extras), Gratis-Extra, Handynummer oder E-Mail mit Code bestätigen (Kundenkonto), Adresse mit Liefergebiet, Zeit, Zahlung, Zusammenfassung zum Bestätigen; eine feste Warenkorb-Leiste ist immer sichtbar. Preise, Gebühren, Liefergebiet und die Bestellung kommen aus den vorhandenen Shop-Funktionen, der Server nimmt nur Knöpfe an, die er selbst angeboten hat. Allergie- und Beschwerdehinweise vermerken die Bestellung "bitte anrufen". Neue Bestellquelle "chat" mit violettem Marker in Küche und Disposition, neue Tabellen tp_shop_chats und tp_shop_chat_msgs (Gespräche werden nach 14 Tagen gelöscht).
 * Geändert: Disposition und Küchenmonitor: Überarbeitung nach dem Audit (lesbarere Schriften, Zeitblock der Zwei-Zeilen-Ansicht, Meldungsleiste, Symbolknöpfe, Sprunglink, Farbvariablen) und Abschnitt zur Küchen- und Dispositionspalette in DESIGN.md.

2026-10-10 == mySeat v6.35.1 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben: Disposition: Die leere Leiste "Als Tour bilden" blieb als blauer Streifen unter der Kopfzeile stehen (ihr display überschrieb das Attribut hidden); sie ist jetzt wirklich versteckt, bis eine Lieferung gewählt ist.

2026-10-10 == mySeat v6.35.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Küchenmonitor: Knopf "2 Zeilen" in der Leiste (merkt sich die Wahl): zwei Zeilen Bons übereinander (2 x Spalten pro Seite, also 10 bei 5 und 8 bei 4 Spalten) mit einer kompakten Karte (Kopf, Zeitzeile mit großer Zeit,
   Fertig und Symbole in einer Reihe, Gerichte in gewohnter Größe). Ein Tourrahmen bleibt in einer Zeile. Nicht auf schmalen Bildschirmen (unter 1000 Pixel).
 * Behoben: Die Leiste "Als Tour bilden" nutzt einen Innenschatten statt eines dicken unteren Randes.

2026-10-10 == mySeat v6.34.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu (Test, Einstellung "Touren (Test)" im Backend, standardmäßig aus): Touren. Die Disposition fasst 2 bis 4 Lieferungen aus der Küche zu einer Tour zusammen (Tour A und B, "Zur Tour" an der Karte, Leiste "Als Tour bilden").
   Der Küchenmonitor zeigt sie in einem gemeinsamen Rahmen mit Buchstabe (Kreis/Quadrat), Farbe (Blau/Rosa) und einer gemeinsamen großen Zeit; eine Tour wird nie über zwei Seiten verteilt, die Chips unten tragen den Buchstaben.
   Zeit: früheste "Raus bis"-Zeit, änderbar mit -5/+5 Min oder freier Uhrzeit (Warnung bei später als zugesagt). Fertig: jeder Bon einzeln (gedimmt, "wartet auf #14"), die Tour geht für die Fahrer erst auf fertig,
   wenn alle fertig sind ("Tour jetzt fertig" erzwingt es). Auf dem Küchenbon steht die Tour. Neue Spalten tour, tour_out_at, tour_wait (web/classes/shop_tours.class.php).
 * Neu: Disposition: "Lieferando-PDF" lädt einen Lieferando-Bon (PDF) vom Rechner hoch und legt die Bestellung an (derselbe Import wie vom Pi, ein schon vorhandener Bon wird gemeldet, nicht doppelt angelegt).

2026-10-10 == mySeat v6.33.2 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben: Adresssuche: Der Google-Rückfall (shop_geocode_google) nimmt nur noch Treffer mit einer echten Straße. Eine falsch gelesene Straße ("Leunissstraße" statt "Leunisstraße") landete sonst mit einem geratenen
   Punkt im falschen Stadtteil (Himmelsthür statt Nordstadt); jetzt gibt es dann keinen Punkt, und die Adresse lässt sich in der Disposition über "Adresse bearbeiten" korrigieren.

2026-10-10 == mySeat v6.33.1 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Fahrer-App: Die Lieferungen "Noch in der Küche" stehen auch auf der Übersichtskarte (gestrichelter Kreis mit der Bestellnummer, Legende ergänzt); ein Tipp springt zur Karte der Lieferung.

2026-10-10 == mySeat v6.33.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Fahrer-App: "Noch in der Küche": angenommene und gerade gekochte Lieferungen ohne Fahrer stehen schon unter den offenen Lieferungen (gestrichelte Karte, "fertig ca. HH:MM Uhr"), ohne Annehmen-Knopf, ohne Ton.
   Sobald die Küche "Fertig" drückt, rückt die Karte in die offenen Lieferungen (shop_driver_soon_orders).
 * Behoben: Reservierung im Backend: Die Personenzahl behielt ein Anführungszeichen ("4'"); PHP 8 verglich sie als Text mit den freien Plätzen ("4'" > 26), sodass Reservierungen ohne Platzmangel auf der Warteliste landeten
   (je nach erster Ziffer der freien Plätze). Die Zahl wird jetzt als ganze Zahl gelesen (ajax/process_reservation.php).

2026-10-10 == mySeat v6.32.1 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben: Lieferando: Der Pi schickt die PDF unverändert zum Auslesen und die auf Bonbreite zugeschnittene Fassung als zweite Datei (pdf_print) zum Drucken. Die zugeschnittene PDF hatte das "ä" beschädigt: die
   bestätigte Uhrzeit wurde nicht gelesen und die Zeile "Bestätigte Uhrzeit" galt als Name (der Name landete im Straßenfeld). Das Auslesen erkennt die Zeile jetzt auch mit beschädigtem "ä" und nimmt eine Zeile mit "Uhrzeit" nie als Namen.
 * Geändert: Bestellseite: der Filter "Scharf" ist vorerst abgeschaltet (zu wenige Gerichte gekennzeichnet); Vegetarisch und Vegan bleiben.

2026-10-09 == mySeat v6.32.0 == amadeushi - http://github.com/amadeushi/myseat

 * Neu: Disposition: "Adresse bearbeiten" an jeder laufenden Lieferung (Straße mit Hausnummer, PLZ, Ort, Hinweis; gleicher Adress- und Zonencheck wie bei "Nochmal zustellen", Eintrag im Verlauf, Betrag bleibt,
   der Zettel wird nicht von selbst neu gedruckt). Lieferando-/Uber-Lieferungen ohne Hausnummer tragen "Hausnummer fehlt", das Feld ist dann schon offen (shop_dispatch_edit_address).
 * Neu: Fahrerkarte: "Fahrauftrag" legt einen Lieferauftrag von Hand an (Adresse, Freitext, Betrag zum Kassieren oder 0, Bar/Karte): sofort im Pool der Fahrer, ohne Küche, ohne Küchenbon, ohne SMS und ohne
   Umsatz (nicht im Tagesbericht und den Tageszahlen; beim Fahrer zählen Lieferung und kassierter Betrag). Quelle 'courier' (shop_create_courier_job).

2026-10-09 == mySeat v6.31.2 == amadeushi - http://github.com/amadeushi/myseat

 * Behoben: Uber Eats und Lieferando: Bestellung und Positionen werden in einer Transaktion gespeichert (das Nachschlagen der Adresse kommt danach). Vorher konnte die Disposition den Lieferzettel
   ("Bon bei Annahme") drucken, bevor die Positionen da waren: Zettel ohne Bestellinhalte.
 * Behoben: Uber Eats Adresse: Straße mit Hausnummer ("Angerburger Straße 35"), Hausnummer-/Zusatzangaben und Anweisungen ("An die Haustür liefern") kommen getrennt vom Bon (shop_uber_address) und gehen ins Hinweisfeld.
 * Behoben: Lieferando-Originalbon: Der Pi (tools/kitchen-pi/lieferando-drucker/myseat-pdf) schneidet die A4-PDF des Tablets auf die Breite des Bons zu (ghostscript), damit er auf 80 mm passt.

2026-10-09 == mySeat v6.31.1 == amadeushi - http://github.com/amadeushi/myseat

 * Geaendert: Der Kuechenbon (ESC/POS) ist besser lesbar: Gerichte und Optionen in doppelter Breite und Hoehe, Name, Strasse, Ort und Anmerkungen gross, Punktlinie zwischen den Gerichten.
 * Neu: Epson TM-m30II per USB am Pi (PRINT_TTY=/dev/usb/lp0); der Druckdienst schreibt direkt, ohne serielle Einstellungen.

2026-10-09 == mySeat v6.31.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Angebote ohne Code (web/classes/shop_offers.class.php, Einstellungen > Lieferservice > Angebote): Gratis-Extra ab einem Warenwert, der mit der Zahl der Hauptgerichte wächst (22 / 38 / 55 EUR bei 1 / 2 / 3+),
   zur Auswahl (Dessert oder kleines Getränk, nur Gerichte ohne Auswahl); darunter zeigt der Warenkorb, was fehlt, und schlägt Snacks, Beilagen und Getränke vor, deren Preis die Lücke schließt. Wer kein Extra will,
   bekommt mit Kundenkonto einen persönlichen Gutschein (2 EUR ab 20 EUR, 30 Tage, wird automatisch abgezogen). Kombi Pizza + Getränk: 1 EUR Nachlass auf das Getränk je Pizza (alkoholfrei und Bier, kein Wein).
   Alles wird auf dem Server gerechnet (neue Spalten offer_cents, offer_note, offer_choice).
 * New: Abholung: Knopf "Ich bin da" auf der Statusseite; Küchenmonitor und Disposition zeigen "Gast ist da" und läuten einmal. Lieferung: Bewertung mit fünf Sternen (ein Tipp) auf der Statusseite, in der Bestellübersicht zu sehen.
 * New: Kennzeichen vegetarisch / vegan / scharf je Gericht (Speisekarten-Editor, mit Vorschlag; Gäste sehen sie erst nach dem Speichern) und Filter-Knöpfe über der Speisekarte. Allergen-Filter bewusst nicht: bei 42 Gerichten fehlt die Allergenangabe.
 * New: Benachrichtigungen auf dem Handy: Knopf auf der Statusseite, Push bei Statuswechsel (web/classes/shop_push.class.php, order/sw.js, VAPID-Schlüssel in den Einstellungen), Manifest und App-Symbole mit Zeus.
 * New: Anmeldestatus sichtbar: Streifen an der Kasse und im Warenkorb, Frage vor dem Abschicken, wenn dieses Gerät schon angemeldet war; Stempel werden nach der Anmeldung für Bestellungen der letzten drei Tage nachgetragen
   (shop_acc_claim_orders); Hinweise in Code-Mail und Anmeldeseite (Code im Browser mit dem Warenkorb eingeben). Zeus im leeren Warenkorb und bei der Bewertung.

2026-10-09 == mySeat v6.30.3 == amadeushi - http://github.com/amadeushi/myseat

 * New: "Noch etwas dazu?" im Warenkorb schlägt nur noch Beiverkauf vor: ein Dessert, ein Getränk und einen Snack bzw. eine Beilage (Kategorien werden am Namen erkannt, höchstens 9 EUR, keine Weinflaschen,
   keine Hauptgerichte). Reihenfolge nach Bestellhäufigkeit, mit dreifachem Gewicht für das, was zusammen mit dem Inhalt des Warenkorbs bestellt wurde; pro Art ein Vorschlag, eine Art, die schon im Warenkorb liegt,
   kommt zuletzt (shop_upsell_candidates in shop.class.php).
 * Fix: Bestellseite am Desktop: Der Warenkorb rutschte beim Scrollen hinter die Suchzeile (fester Abstand von 152 px); er richtet sich jetzt nach den gemessenen Höhen von Kopfleiste und Suchzeile.

2026-10-09 == mySeat v6.30.2 == amadeushi - http://github.com/amadeushi/myseat

 * Fix (Audit app.amds.at/order/): Die Gerichtsbilder der Speisekarte kommen als Vorschauen (240 und 480 px, uploads/menu/t240 und t480, per srcset) statt als Originale mit 115 bis 190 KB: 76 Bilder waren zusammen
   9,9 MB, die 240-px-Fassungen sind zusammen 0,7 MB. Neue Uploads bekommen ihre Vorschauen sofort, bestehende beim ersten Aufruf der Seite; beim Löschen eines Bildes gehen sie mit.
 * Fix: Barrierefreiheit der Bestellseite: unsichtbare Hauptüberschrift (h1), aria-current an der aktiven Kategorie, Sprunglink "Zur Speisekarte springen" (erscheint beim ersten Tab).
 * Fix: Die Links AGB, Impressum und Datenschutz unter den Gästeseiten (Bestellung, Reservierung, Feedback) sind 44 px hoch.
 * Doc: DESIGN.md beschreibt die Pizza-Oberfläche (eigene Farben und Radien) als bewusste Abweichung.

2026-10-08 == mySeat v6.30.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Mail "Reservierung bestätigt" nach der Genehmigung über den Link in der Benachrichtigungsmail (api/request.php): die Uhrzeit kam als "7:00 pm Uhr" und das Datum fehlte, weil dort keine Sitzung die
   Einstellungen ($general) lädt. appr_send_guest_mail liest Zeit- und Datumsformat jetzt aus den Einstellungen des Standorts (Rückfall 24 h, d.m.Y).
 * Fix: Deutsche Reservierungsmails, die Seite "Reservierung ansehen/absagen" (api/cancel.php) und die Bestätigungsseite (api/process_booking.php) zeigen die Uhrzeit immer im 24-Stunden-Format ("19:00 Uhr"),
   egal was das Zeitformat im Backend sagt (neue Funktion formatTimeGuest in local.class.php).

2026-10-08 == mySeat v6.30.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Disposition: Bestellungen von Lieferando und Uber Eats haben einen Knopf "Originalbon drucken". Uber Eats: das Bild des Bons, Lieferando: die PDF; beides öffnet sich in einem neuen Tab zum Drucken
   im Browser (web/bon_original.php, Recht Reservierung bearbeiten). Die Originale werden ab jetzt mit der Bestellung gespeichert (neue Tabelle tp_shop_order_docs, wird beim ersten Aufruf angelegt);
   Lieferando-Bestellungen von vorher haben keine PDF, bei Uber Eats gilt das Bild, solange es noch in der Bon-Tabelle liegt.
 * New: Gästekarte (Status der Bestellung): der Fahrer ist Zeus (order/zeus_dot.png), als Silhouette mit goldenem Schimmer, der dem Umriss folgt.
 * New: Küchenmonitor: das Restaurant-Logo steht gedimmt im Hintergrund (sichtbar, wo keine Karte liegt); "Keine offenen Bestellungen" sitzt unter dem Logo.
 * New: Favicon der ganzen Seite ist der Kopf von Zeus (favicon.ico, favicon-32.png, apple-touch-icon.png), in allen Seiten eingebunden; die mySeat-Logos (web/images, uploads/logo) sind durch das Logo des Restaurants ersetzt.

2026-10-08 == mySeat v6.29.3 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Kunden: Beim Ausstellen eines Gutscheins und beim Gutschreiben eines Stempels behielt der feste Betrag seine Markierung, wenn man einen eigenen Betrag eintippte, und ein Klick auf Kulanz (oder einen
   anderen Grund, die Gültigkeit) löschte den getippten Betrag. Jetzt verliert der feste Betrag beim Tippen die Markierung, und der getippte Betrag bleibt bei jeder weiteren Auswahl stehen.

2026-10-08 == mySeat v6.29.2 == amadeushi - http://github.com/amadeushi/myseat

 * New: Küchenmonitor und Küchenbon: Bei "Sofort"-Bestellungen (keine Wunschzeit) steht "SOFORT" groß, die Uhrzeiten sind kleine Nebenzeilen ("Raus bis", Lieferzeit); die Küche sieht, dass nicht auf eine
   Uhrzeit gewartet wird. Bestellungen mit Wunschzeit, Lieferando und Uber Eats unverändert.
 * New: Küchenmonitor: Knopf "Neu laden" (der Monitor hat keine Tastatur für F5). Ton, Vollbild und Neu laden sind Symbole mit Hinweistext beim Darüberfahren (Ton nur im Küchenmonitor, nicht in der Disposition).
 * New: Druckdienst (Pi): kann auch einen USB-Drucker (Epson TM-m30II, /dev/usb/lp0, PRINT_TTY) statt des NCR am seriellen Adapter ansprechen; Anleitung in tools/kitchen-pi/README.txt (noch nicht am Gerät getestet).

2026-10-07 == mySeat v6.29.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Gästeshop (Handy/Tablet): Der Dialog "Liefert ihr zu mir?" verschwand hinter Suchfeld und Kategorieleiste, weil die Kopfleiste seit v6.29.0 nicht mehr sticky ist und ihre Ebene (z-index) verlor.
   Die Kopfleiste der Menüseite hat jetzt position: relative mit z-index 30.

2026-10-07 == mySeat v6.29.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Uber Eats: gelesene Bons werden als Bestellung übernommen (Backend > Einstellungen > Lieferservice > Uber Eats Bons, Haken "Gelesene Bons sofort als Bestellung übernehmen"; aus, bis man ihn setzt).
   Automatisch nur bei frischen Bons (bis 45 Min alt) mit sauberer Lesung, Lieferungen brauchen Adresse und Telefon; danach kommt der Küchenzettel über die Druckwarteschlange. Bei Barzahlung gilt der
   "Fälliger Bargeldbetrag" des Bons als Summe (Marketplace-Gebühr wird nie aufgeschlagen, die Differenz steht als Rabatt mit Notiz). Uber-Bestellungen erhalten SMS und Statusseite, aber keinen Stempel;
   Lieferando erhält weiterhin keine SMS. Datum/Uhrzeit werden in PHP aus dem Bontext gelesen, das Bild wird vor dem Lesen verdoppelt.
 * New: Uber-Eats-Bridge (Pi): beantwortet das Tablet auch ohne den echten TM-m30II aus einem aufgezeichneten Dialog (PRINTER_MODE auto/offline/relay).
 * New: AGB: Link zu den AGB im Reservierungsformular (Haken ist nicht mehr vorausgewählt, mit Hinweis bei fehlendem Haken), im Checkout, in der Fußzeile aller Gästeseiten und in den Reservierungs- und
   Bestellbestätigungen (config: $settings['termsLink']).
 * New: Küchenmonitor: einheitlicher Zeitblock für Lieferando, Uber Eats, eigene Lieferungen und Abholungen ("Raus bis" groß, andere Zeit klein), ruhigerer Kopf, Plattform-Badges, Gerichtsnamen brechen um.
 * Fix: Gästeshop (Handy/Tablet): Suche und Kategorieleiste verschwanden beim Scrollen hinter der Kopfleiste; Abstände werden jetzt gemessen, unter 1024 px scrollt die Kopfleiste weg.
 * Fix: Bestellübersicht: Das Werkzeuge-Menü bleibt nicht mehr offen.
 * Fix: Reservierungsformular: Fehlermarkierung (rosa/rot) blieb auf den Uhrzeiten stehen und kam bei jedem Fehler zurück.

2026-10-06 == mySeat v6.28.5 == amadeushi - http://github.com/amadeushi/myseat

 * New: Küchenmonitor: Bei Lieferungen (eigene und Lieferando) ist "Raus bis" jetzt größer (46 px) als die Lieferzeit darunter (24 px); für die Küche zählt, wann das Essen die Küche verlassen muss, nicht die
   Zeit beim Gast. Abholungen und Sofort-Karten bleiben unverändert.
 * Fix: Küchenmonitor: Der "Fertig"-Knopf der Karten war seit v6.26.0 fast unsichtbar (dunkler Hintergrund, dunkle Schrift, falsche Breite). Die Regeln der Spalte "Erledigt" (.ks-done) trafen wegen der
   gleichen Klasse auch den Knopf; sie gelten jetzt nur noch für aside.ks-done.

2026-10-06 == mySeat v6.28.4 == amadeushi - http://github.com/amadeushi/myseat

 * New: Kasse: Der Schalter für die Vor-Ort-Abholung heißt jetzt "Vor-Ort-Abholung: keine Telefonnummer, Name freiwillig". Ist er angehakt, ist neben der Telefonnummer auch der Name keine Pflicht mehr (Feld zeigt
   "freiwillig"). Ohne Namen wird die Bestellung als "Abholer" gespeichert, damit Küchenmonitor, Bon, Disposition und Tagesbericht kein leeres Namensfeld zeigen. Die Prüfung gilt in der Kasse
   (orders_pos.js) und auf dem Server (shop_create_manual_order); Lieferungen verlangen weiter Name, Telefonnummer und Adresse.

2026-10-06 == mySeat v6.28.3 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Tischplan: Die Rückfrage (z.B. "Trotzdem zuweisen?", Löschen, Online-Umstellung) erscheint im Seitenfeld und scrollte aus dem Bild, sobald man zu den Tischen heruntergescrollt hatte (das Seitenfeld
   war ein normales Flex-Element oben neben dem Plan). Das Seitenfeld ist jetzt neben dem Plan sticky (top 12px, höchstens Fensterhöhe, scrollt in sich). Unter 900 px Breite, wo es unter dem Plan liegt,
   klebt es solange eine Rückfrage offen ist unten am Fensterrand (Klasse tp-confirming, roter Rand, Schatten).

2026-10-06 == mySeat v6.28.2 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Die Pfeile neben dem Datum, "Heute" und die Kalenderauswahl im Backend verlinkten nur auf ?selectedDate=..., ohne die Seite zu nennen. Welche Seite danach kam, entschied $_SESSION['page'], und die gilt
   für alle Browser-Tabs gemeinsam: Wer in einem zweiten Tab die Bestellübersicht oder die Disposition öffnete, wurde im Reservierungs-Tab beim nächsten Klick auf einen Pfeil dorthin geschickt. Die Links tragen
   jetzt ihre Seite fest (Dashboard p=1, Reservierungstag p=2, im Footer die Seite des aktuellen Aufrufs).
 * Fix: Dieselbe Schwäche an weiteren Stellen beseitigt: Reiter Liste/Neue Reservierung/Storniert und "Zurück" der Suche (p=2), Link zu stornierten Buchungen unter "Letzte Aktivitäten" (p=2), Hinweis "Neuer Eintrag"
   (p=2), Event-Links im Meldungskasten (p=2), Links "Lieferservice-Einstellungen" im Menü- und Zonen-Editor, Formular der allgemeinen Einstellungen und Plugin-Links (p=6), Outlet-Wechsel im Bearbeitungsmodus.

2026-10-06 == mySeat v6.28.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Eine an der Kasse erfasste Bestellung (shop_create_manual_order) wird sofort als "angenommen" angelegt, mit der Annahmezeit "jetzt", und musste vorher auf der Disposition noch einmal angenommen werden,
   obwohl sie schon eine Zeit hatte (die dem Anrufer genannte oder die gewählte Wunschzeit). Sie steht gleich auf dem Küchenmonitor und in der Spalte "in Arbeit" der Disposition, ohne Klingelton und ohne
   die Frist von 8 Minuten für "neu". Bestellungen aus dem Gäste-Shop bleiben "neu", bis sie angenommen werden.
 * New: Disposition: Schalter "Bon bei Annahme" (neben Vollbild, pro Browser gespeichert, zunächst aus). Ist er an, druckt der Browser für jede angenommene Bestellung einmal den Lieferschein, auch für die,
   die gleich angenommen ankommen (Kasse, Lieferando, Uber Eats). Was beim Öffnen der Seite schon da ist, wird nicht nachgedruckt, mehrere Bons kommen mit vier Sekunden Abstand nacheinander, die Liste der
   gedruckten Bestellungen bleibt über ein Neuladen erhalten (sessionStorage). Der Browser druckt ohne Rückfrage, wenn er mit --kiosk-printing gestartet ist.

2026-10-06 == mySeat v6.28.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Uber Eats-Bons werden gelesen (web/classes/shop_uber.class.php). Das Bild geht an einen Webhook in n8n (Einstellung uber_read_url, Geheimnis uber_read_secret im Kopf X-Uber-Secret), dort liest ein OpenAI-
   Bildmodell es und antwortet mit JSON; Anweisung und Schema (shop_uber_prompt, shop_uber_schema) liegen in mySeat, n8n reicht sie nur weiter. Stufe "small" (gpt-4.1-mini), Stufe "large" (gpt-4.1) nur, wenn
   die Summe nicht stimmt und die Einstellung uber_read_large an ist. shop_uber_check rechnet nach: Positionen plus Optionen (der Preis einer Option gilt je Stück der Zeile) gegen die Zwischensumme, dann
   Zwischensumme, Liefergebühr, weitere Gebührenzeilen (Marketplace-Gebühr), Rabatt und Trinkgeld gegen den Endbetrag. Zustände eines Bons: new, read (stimmt), check (zu prüfen, mit Grund), error, imported.
   order/uber_import.php antwortet dem Pi zuerst und liest danach; was an n8n scheiterte, wird mit dem nächsten Bon nachgelesen. 13 Muster vom 3. bis 5. Oktober: alle echten Bons fehlerfrei gelesen.
 * New: Einstellungen > Lieferservice > "Uber Eats Bons": Adresse des Webhooks, Haken für die zweite Stufe, Zähler je Zustand und die Liste der letzten Bons mit den gelesenen Positionen (ohne Namen und
   Adressen). Knöpfe: "Letzten Bon testweise lesen", "Zu prüfende Bons neu lesen", "Die letzten 4 Bons neu lesen", "Neu lesen (Zahlart fehlt)" (Bons, die vor dem Format mit Zahlart gelesen wurden) und
   "Als Bestellung übernehmen".
 * New: Übernahme als Bestellung (shop_uber_import): source uber_eats, external_ref ue:<Code>, Name, Adresse (mit Koordinaten), Telefon, Positionen mit Optionen. Nur wenn die Summe stimmt und die Zahlart erkannt ist:
   "Gezahlter Betrag" ist bei Uber bezahlt (payment_method uber_eats, bezahlt), "Fälliger Bargeldbetrag" ist Barzahlung, die der Fahrer kassiert (cash, offen). Weitere Gebührenzeilen zählen zur Gebühr. Ein Bon
   nicht von heute wird als Test-Bestellung angelegt (nicht im Tagesbericht, löschbar; danach lässt er sich neu übernehmen). "Fällig um" auf dem Bon gilt als zugesagte Zeit (Wunschzeit), ohne Zeit gilt die
   übliche Lieferzeit der Einstellungen. Die automatische Übernahme folgt, wenn echte Bons mit Adresse und Telefon gesehen sind.
 * New: Abzeichen "Uber Eats" (grün) auf Küchenmonitor, Disposition und Fahrerkarte, Balken "UBER EATS" und "bei Uber Eats bezahlt" auf den Zetteln (bon.php, escpos.class.php), Zahlart in der Kundenübersicht.
   Tagesbericht: Abschnitt "Uber Eats (online bezahlt)", Storno getrennt, Barzahlungen zählen wie eigene in die Bar-Kasse mit dem Hinweis "darin Uber Eats bar".
 * Fix: Bestellungen von Lieferando und Uber Eats lösen keine SMS "unterwegs" (shop_sms_status), keine Treuestempel (shop_stamp_award) und keine Feedback-Mails (shop_feedback) mehr aus. Bei Lieferando
   passierte das nur nicht, weil dort keine Telefonnummer gespeichert wird; Uber-Bons haben eine.

2026-10-06 == mySeat v6.27.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Uber Eats-Bons kommen über den Pi in der Küche zu mySeat (tools/kitchen-pi/uber-eats-bridge). Der Pi meldet sich im WLAN wie der Epson-Bondrucker (TM-m30II), den das Uber-Eats-Tablet sucht: Suchanfragen
   (UDP 3289) gehen an den echten Drucker und kommen mit MAC und IP des Pi zurück, Port 80 antwortet wie die Netzwerkkarte des Druckers, auf Port 9100 nimmt er die Druckaufträge an und reicht sie an den echten
   Drucker durch (der Zettel in der Küche kommt wie vorher). Aus jedem Auftrag setzt er den Bon, der ein Bild ist (GS 8 L, zlib, 512 Punkte breit), als PNG zusammen und schickt ihn an order/uber_import.php (Kopf
   X-Api-Key). Was Uber Eats vor dem Drucken abfragt, ist in bridge.py beschrieben: ohne Antwort auf die Befehle 0x0015/0x0016, auf Port 80 und auf 0x0017 ("wer ist verbunden", mit der IP des Verbundenen, beim Trennen
   wieder leer) meldet die App "Fehler beim Verbinden". Der Dienst läuft als systemd-Dienst (uber-bridge.service, nur er darf Port 80 öffnen), Bilder warten in /var/spool/uber-bridge/pending, bis mySeat sie nimmt.
   Das Protokoll enthält nur Größen und Zeiten, nie Inhalte. tools/kitchen-pi/uber-eats-lauscher ist das Prüfwerkzeug dazu (protokolliert auch Inhalte, nur zum Testen).
 * New: mySeat speichert die Uber-Eats-Bons (neue Tabelle tp_shop_uber_slips: Bild, Hash, Zeit, Status; dasselbe Bild nur einmal; 14 Tage, SHOP_UBER_KEEP_DAYS, dann gelöscht, weil Namen, Adressen und Telefonnummern
   darauf stehen). Der Schlüssel (shop_uber_key, Einstellung uber_import_key) wird beim ersten Aufruf erzeugt und steht in Einstellungen > Lieferservice unter "Uber Eats Bons" mit der Zahl der empfangenen Bons. Das
   Auslesen zur Bestellung folgt, sobald Bons mit Adresse und Telefon vorliegen (Texterkennung mit Tesseract war für Preise nicht brauchbar, vorgesehen ist ein Bildmodell mit Summenprüfung).
 * New: Lieferando-Import übernimmt Straße, PLZ und Ort aus dem Beleg und bestimmt die Koordinaten (shop_geocode); damit erscheinen Lieferando-Lieferungen mit Namen, Ortsteil und Entfernung auf der Fahrerseite
   (order/driver.js: der Name steht in der Kopfzeile der Karte, der Ortsteil darunter) statt als "Unbekannte Strecke".
 * New: Fahrerkarte (fahrerkarte.js): Lieferando-Bestellungen tragen das orange Abzeichen "Lieferando" in der Liste und im Kopf der Detailansicht (die Disposition liefert dazu source, shop_dispatch_map).
 * Fix: Pi als Lieferando-Drucker (tools/kitchen-pi/lieferando-drucker): CUPS stellt den PDFs PJL-Befehle voran, das Backend schneidet jetzt das PDF heraus (pdf_part); es läuft als Benutzer lp, setup.sh legt die
   Zugriffsrechte für Schlüsseldatei und Ablage an; Standardadresse des Imports ist app.amds.at.

2026-10-05 == mySeat v6.26.0 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Bondrucker der Küche (tools/kitchen-pi/print-agent.py): Der Druckdienst löste für jeden Bon den Kernel-Treiber (io_edgeport) und sprach den NCR 7197 direkt per USB an. Danach startete sich der
   Drucker nach 5 bis 25 Sekunden selbst neu und schnitt ab, was bis dahin nicht angekommen war (Testbon mit 25 Positionen brach bei Pos 18 ab), und ohne Treiber fehlte die Flusskontrolle (Lieferung #10:
   ein Stück mitten im Bon fehlte). Jetzt schreibt der Dienst über den Treiber (/dev/ttyUSB0), der Treiber bleibt an, der Drucker startet nicht mehr neu; python3-usb und die udev-Regel werden nicht mehr gebraucht.
   Das Protokoll nennt zu jedem Bon Größe und Dauer.
 * New: Alle Zettel (Küchenbon und Lieferbon, auf dem Pi-Drucker und im Browser: escpos.class.php, bon.php): über jedem Gericht "Pos n von N", unten "Kontrolle: N Positionen / M Stück" und als letzte Zeile
   "--- ENDE ---". Positionen und Stück werden aus derselben Liste gezählt, die gedruckt wird (shop_slip_counts); eine Lücke zeigt sich als Sprung in den Nummern, ein abgeschnittener Bon am fehlenden ENDE.
 * New: Küchenbildschirm: Spalte "Erledigt" (letzte 2 Stunden, was die Küche auf Fertig gesetzt hat, neueste oben; shop_kitchen_done, op=kitchen liefert "done"). Ein Tipp klappt die Bestellung auf: Positionen
   mit denselben "Pos n" wie auf dem Zettel, Notizen, Zutaten, dazu Küchenbon und Lieferzettel noch einmal drucken. Die Taste "Erledigt (n)" blendet die Spalte ein und aus. Die offenen Karten zeigen "Pos n" unter der Menge.
 * New: Kasse: Gleiche Gerichte mit Auswahl (Gericht, Variante, Zutaten und Hinweis gleich) werden zu einer Position mit größerer Menge zusammengelegt, wie im Online-Shop; bisher ergab jedes Hinzufügen eine neue Zeile.
 * New: Kasse: Straßenvorschläge beim Tippen der Lieferadresse (Google Places API (New), über den Server: shop_places_suggest/shop_places_pick, ajax/shop_pos.php address_suggest/address_pick). Ab 4 Zeichen, nach 0,4 s
   ohne Tippen, gleiche Frage nicht zweimal, höchstens 8 Abfragen je Eingabe, 90 je Minute und Anmeldung; Vorschläge aus dem Ort des Restaurants zuerst. Die Auswahl füllt Straße, PLZ und Ort, die Zonenprüfung läuft darauf.
   Einstellung places_suggest (Haken im Lieferservice, Standard an); "Verbindung prüfen" beim Google-Schlüssel meldet auch die Places-Schnittstelle. Neue Tabelle tp_shop_places_use zählt die Abfragen je Tag, die
   Einstellungen zeigen heute, Monat und letzten Monat.
 * Fix: Lieferando-Import liest die Belege, die Lieferando seit dem 5. Oktober auf Englisch druckt (Delivery, Pickup ETA, Confirmed time, Total, Delivery costs, Stamp card, Important, Order is paid online, Payment Online):
   Zeit, Gesamtbetrag, Gebühr, Zahlung und Name stimmen wieder. Abzüge (Stempelkarte) werden als Rabatt gespeichert (discount_cents) und in die Summenprüfung einbezogen; eine unbekannte Art steht als Hinweis in der Notiz.
   Abholungen ("Pickup ETA") werden als Abholung gespeichert. Der Name wurde bei englischen Belegen als "Confirmed time" gespeichert, das ist behoben.

2026-10-05 == mySeat v6.25.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Reservierungsformular für Gäste (api/reserve.php): Die Personenzahl sprang beim Wechsel des Tages (und bei "Heute" oder beim Wechsel des Lokals) auf 2 zurück, weil ein
   Session-Eintrag (selected_pax) geprüft wurde, den nie jemand setzt. Jetzt beginnt nur der erste Besuch mit 2, danach bleibt die gewählte Zahl.
 * Fix: Lieferando-Import erkennt Abholungen: der Beleg einer Abholung trägt die Zeile "Pickup ETA" statt "Abholung" und wurde als Lieferung gespeichert. Erkannt werden jetzt auch
   "Pickup" und "Delivery ETA"; wird gar keine Art gefunden, steht "[Beleg prüfen: Art der Bestellung ... nicht erkannt]" in der Notiz der Bestellung. Die Abholzeit ("Bestätigte Uhrzeit")
   gilt auf dem Küchenbildschirm als Ausgabezeit.

2026-10-05 == mySeat v6.25.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Feedback-Mail nach Bestellungen (web/classes/shop_feedback.class.php, web/cron/send_order_feedback.php): zwei Stunden nach Abschluss bekommt der Gast eine freundliche Mail mit
   einem Tipp auf die Sterne, danach eine kurze Seite (api/feedback.php) mit Kacheln und freiem Text. Läuft über den Küchenmonitor-Takt (shop_fb_tick, höchstens alle zehn Minuten) oder den Cron.
   Hinweis an das Haus bei 1 bis 3 Sternen, bei 5 Sternen die Bitte um eine Google-Bewertung; die Antworten landen im vorhandenen Feedback-Backend (tp_feedback mit order_id und kind
   delivery/pickup, Status requested/partial/submitted). Abmelden von der Mail per Link (tp_shop_mail_optout). Einstellungen feedback_on (Haken im Lieferservice), feedback_since,
   feedback_outlet_id.
 * Change: Öffentliche Bewertungen sind anonym ("Ein Gast" / "A guest", ohne Vorname und Initiale): api/reviews.php, api/reviews_widget.php, Einwilligungstexte der Feedback-Seite.
 * New: Der Pi als Drucker "Lieferando" (tools/kitchen-pi/lieferando-drucker): das Tablet druckt den Bon im Android-Druckfenster auf den Pi (CUPS, IPP), das PDF geht an
   order/lieferando_import.php (statt über n8n/Nextcloud). setup.sh richtet es ein, myseat-pdf ist das CUPS-Backend (Wiederholung bei Serverfehler, PDFs bleiben in /var/spool/myseat-pdf).

2026-10-05 == mySeat v6.24.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Kunden (Backend-Seite p=13, Menü "Kunden"): Liste mit Suche und Ansichten (Stammgäste, Neu, Schlafend, Stempel fast voll, Gutschein offen, Mit Konto, Mit Hinweis, Auffällig),
   daneben die Kundenkarte mit Stempelkarte, Gutscheinen, Zahlen, Notiz und Merkmalen, Konto, Bestellungen und Verlauf. Die Kunden werden aus den Bestellungen (Telefon, E-Mail) gebildet
   und mit Konto, Stempeln und Gutscheinen verknüpft; Bestellungen ohne Nummer (Lieferando) sind keine Kunden. Von Hand: Notiz und Merkmale (Stammgast, VIP, Allergie, Vorsicht, nur passend bar),
   Stempel gutschreiben (mit Grundbetrag, Betrag ändern, zurücknehmen), Gutschein ausstellen oder sperren, jeweils mit Grund, Verlauf und Haken "Gast benachrichtigen" (Mail oder SMS);
   Konto sperren und überall abmelden, zwei Kunden zusammenführen, Auskunft drucken (web/kunde_auskunft.php) und Daten löschen (Bestellungen bleiben ohne Personenbezug).
   Neue Tabellen tp_shop_customer_notes, tp_shop_customer_links, tp_shop_customer_log, neue Spalte blocked an tp_shop_accounts; die Bestellnummer der Stempel ist jetzt vorzeichenbehaftet
   (Handstempel haben eine negative Nummer). Einstellungen cust_regular_n, cust_regular_days, cust_sleep_days, cust_new_days (ohne Oberfläche).
 * New: Kasse: Erkennt sie den Anrufer, steht der Hinweis zum Kunden (Merkmale und Notiz) oben im Bon, dazu Stempelstand, Gutschein und ein Link auf die Kundenkarte; "Bestellung erfassen" von
   der Kundenkarte bringt die Nummer mit (main_page.php?p=12&phone=...).

2026-10-05 == mySeat v6.23.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Tagesbericht (web/tagesbericht.php) als zwei kurze Bons (80 mm), aus der Disposition und aus Bestellungen zu öffnen, mit Tageswahl: Zettel Bar (Bar-Soll aufgeteilt
   auf Fahrer, Abholung und Lieferando bar, Rückgeld, Karte an der Tür, offene und stornierte Aufträge, Zeilen zum Zählen von Hand) und Zettel Online (eigener Shop über Mollie
   nach Zahlart, Lieferando online, zu klärende Rückzahlungen, stärkste Stunde, Top-Gerichte). Druck auf den Bondrucker über den Druckagenten oder per Browser. Neue Spalten pay_detail
   (Zahlart bei Mollie) an tp_shop_orders sowie kind und report_date an tp_shop_print_jobs.
 * Fix: Die Tagesabrechnung eines Fahrers (Bar und Karte an der Tür) zählte nur nicht bezahlte Bestellungen; beim Abschluss einer Lieferung wird sie aber als bezahlt gesetzt, die Summen
   standen damit fast immer auf 0. Jetzt entscheidet die Zahlart.

2026-10-05 == mySeat v6.22.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Kasse (Erfassung): Taste "-10 % Rabatt" (F6) und Taste "+ Aufschlag" (F7) unter der Summe. Der Rabatt gilt auf Speisen und Liefergebühr (Einstellung pos_discount_pct,
   Standard 10), der Aufschlag in Euro (+1, +2, +5 oder frei, bis 50 EUR). Grund per Tippen, keine Sperre. Summe, Ansage, Rückgeld, Bestätigung, "Zuletzt erfasst", Lieferschein
   (Papier und ESC/POS), Bestellliste und Statusseite zeigen Rabatt und Aufschlag. Der Server rechnet allein (neue Spalten surcharge_cents und adjust_note an tp_shop_orders).
 * New: Bestellen bis Ladenschluss: der Shop nimmt Bestellungen bis zum Ende der Bestellzeit an, auch wenn die Ware danach noch rausgeht. Einstellung "Letzte Bestellung vor
   Ende der Bestellzeit" (last_order_min, Standard 0 = bis Ladenschluss).

2026-10-05 == mySeat v6.21.3 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Bestellbestätigungen kamen bei Online-Zahlungen (Mollie) doppelt: der Webhook von Mollie und die Statusseite des Gastes fragen gleichzeitig nach dem Zahlungsstand und
   lösten beide die Mails aus. Der Wechsel auf "bezahlt" ist jetzt atomar, nur der Aufruf, der die Zeile wirklich ändert, geht weiter (shop_mollie_sync).

2026-10-05 == mySeat v6.21.2 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Zwei gleichzeitig eintreffende Aufträge (zwei Lieferando-Importe, ein Import und eine Telefonbestellung) bekamen dieselbe Nummer des Tages. Berechnen der Nummer und
   Einfügen laufen jetzt unter einer Sperre (Lieferando-Import, Kasse, Online-Bestellung, Testbestellung).
 * New: Fahrerkarte: der Name des Gastes steht auf den Auftragskarten, bei den Stopps eines Fahrers und in den Köpfen der Auftrags- und Zuteilungsansicht.

2026-10-05 == mySeat v6.21.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Lieferando-Import liest den Zahlungsstand richtig: nur der Block "Wichtig:" zählt. Barbestellungen ("nicht bezahlt worden", "Zahlung Bar") werden als bar und
   offen gespeichert, "Bezahlt mit" als Betrag des Gastes (Rückgeld); unklare Zahlung gilt als offen. Bezahlte Lieferando-Bestellungen drucken "bei Lieferando bezahlt".
 * Fix: Lieferando-Import verliert keinen Text mehr: umgebrochene Titel ("Folienkartoffel mit Hähnchenbrust", "fritz-limo honigmelone 0,33l (Mehrweg)"), Notizen
   zum Artikel ("Bitte schneiden"), mitten im Wort umgebrochene Optionen. Optionspreise, Lieferkosten und Servicegebühr werden mitgelesen. Stimmt die Summe nicht oder
   bleibt eine Zeile übrig, steht "[Beleg prüfen: ...]" vorn in der Bestellnotiz.
 * Fix: Küchenbildschirm: Bestellungen mit zugesagter Zeit (Lieferando, Wunschzeit) sind erst verspätet, wenn die Ware die Küche verlassen müsste; kein "Sofort" bei
   Lieferando. Neu: Lieferando-Badge auf den Karten.
 * New: Fahrerseite: der Name des Gastes steht groß auf den Karten der offenen Aufträge und der Warteschlange.

2026-10-05 == mySeat v6.21.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Erfassungsseite (Kasse, main_page.php?p=12) neu gebaut nach POS-Logik: links die Karte mit Suche (Tastatur) und den Reitern Beliebt und
   Dieser Gast, rechts der Bon in der Reihenfolge des Gesprächs (Wer, Was, Wohin, Wann, Zahlung) mit Summe, Ansage und "Anlegen" immer sichtbar.
   Anrufer werden erkannt (Name, Adresse, Stammkunde, "Wie letztes Mal"), Zone, Gebühr, Stadtteil, Strecke und Fahrzeit erscheinen beim Tippen.
   Ansage der Zeit (Grundzeit plus Minuten je Bestellung in der Küche, Einstellungen quote_free_orders und quote_per_order_min) und Wunschzeit.
   Warnungen: Lieferung pausiert, außerhalb der Bestellzeiten, außerhalb des Gebiets, Mindestbestellwert, doppelte Bestellung am Tag.
   Nach dem Anlegen: Bestätigung, "Zurücknehmen" (neue Aufträge, 10 Minuten) und "Zuletzt erfasst". Tasten F2, F3, Strg+Enter, Kassenmodus.
 * New: "Gast zahlt mit" bei Barzahlung: Rückgeld auf dem Lieferschein und auf der Fahrerseite (neue Spalte pay_with_cents in tp_shop_orders).
 * New: Lieferando-Bestellungen tragen auf beiden Bons einen schwarzen Streifen "LIEFERANDO" (web/bon.php, ESC/POS).
 * Fix: "Übernehmen" früherer Bestellungen verlor die Extras (shop_guest_history).

2026-10-05 == mySeat v6.20.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Fahrerkarte für die Disposition (web/fahrerkarte.php), gebaut für einen hochkant stehenden Monitor: große Karte mit dem Restaurant, den Lieferungen
   (offen, zugeteilt, unterwegs, in der Küche, überfällig) und den Fahrern mit ihrer Spur; darunter die Listen der Fahrer und Aufträge. Auswahl eines Fahrers,
   eines Auftrags oder beider: Zoom, hervorgehobene Spur und Stopps, "Zuteilen an" mit Empfehlung (frei, Entfernung, nah an seinen Stopps), Zuteilen, Umteilen
   und Zurück in den Pool mit Rückgängig. Dazu Fahrerstatus, Ankunftsschätzung, Filter (Alle, Offen, Überfällig), zuschaltbare Liefergebiete und der Regler
   "Wo war der Fahrer?" über seine Spur. In der Disposition öffnet "Fahrerkarte" die neue Seite, der Knopf "Karte" einer Lieferung mit diesem Auftrag.
 * New: Der Weg der Fahrer wird gespeichert (neue Tabelle tp_shop_driver_track, ein Punkt je Minute oder 25 m) und nach "Weg der Fahrer" Tagen gelöscht
   (Einstellungen > Lieferservice, Standard 7, 0 = nichts speichern). Neue Spalte phone an tp_shop_drivers: Telefonnummer des Fahrers für "Anrufen".
 * New: Lieferando-Import: Die Bestellzeit des Belegs ist jetzt die Eingangszeit des Auftrags (bisher die Zeit des Imports).
 * Changed: Die kleine Fahrerkarte der Disposition ist durch die neue Seite ersetzt.

2026-10-05 == mySeat v6.19.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Eine Bestellung zu einer Wunschzeit behält diese Zeit beim Annehmen: Im Dispositionsbildschirm und in der Bestellliste wird bei Wunschzeit keine
   Minutenzahl mehr abgefragt (ein Knopf "Annehmen"), und der Server überschreibt die Zielzeit nicht mehr. Die Statusseite des Gastes zeigt bei Wunschzeit
   immer die gewählte Zeit, auch bei Bestellungen, bei denen sie vorher überschrieben wurde.
 * Fix: Lieferando-Import: Die "Bestätigte Uhrzeit" des Belegs wird als Zielzeit übernommen (bisher blieb sie leer, Disposition und Küche rechneten mit der
   Zeit des Imports). Liegt sie deutlich vor der Bestellzeit, zählt der Folgetag.
 * Fix: Auf dem Lieferschein (Browser-Bon und Bon am Pi-Drucker) wird die Telefonnummer nicht mehr gedruckt.

2026-10-05 == mySeat v6.19.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Fahrerseite für Fahrer, die die Stadt nicht kennen: Jede Lieferung zeigt den Stadtteil (von OpenStreetMap, einmal je Bestellung gespeichert) und die
   Fahrstrecke vom Restaurant (OSRM, Auto), bei Ausfall des Dienstes die Luftlinie als "ca.". Dazu: Karte der offenen Lieferungen, Hinweis "liegt nah bei #12",
   Warteliste nach kürzestem Weg, Sortierung nach Zeit oder Nähe, GPS-Anzeige mit Warnung, Wechselgeld-Rechner, Prüfliste vor dem Start, Ton und Vibration
   bei neuen Lieferungen, Schichtbilanz.
 * New: Schutz vor versehentlicher Bedienung: Starten und Zustellen nur per Wisch-Regler, Annehmen mit 7 Sekunden Rückgängig, Pausieren, Zurückgeben und
   Fehlgeschlagen hinter "Mehr", der Bildschirm bleibt während einer aktiven Lieferung an.
 * New: Einstellungen > Lieferservice > "Stadtteile für die Fahrer": Namen von OpenStreetMap umbenennen oder eine Straße oder PLZ fest einem Stadtteil
   zuordnen. Neue Tabelle tp_shop_suburbs, neue Spalten suburb, route_m, route_s, geo_at an tp_shop_orders (werden von selbst angelegt).
 * Fix: Eine live in die Reservierungstabelle eingefügte neue Reservierung zeigte die Uhrzeit im englischen 12-Stunden-Format, bis die Seite neu geladen
   wurde (ajax/reservations_new_rows.php überschrieb die Einstellungen).

2026-10-05 == mySeat v6.18.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Der Küchenmonitor bleibt lange angemeldet: Küchenmonitor, Disposition, deren Abfragen und der Bondruck holen die Sitzung aus dem
   "Angemeldet bleiben"-Cookie zurück (web/classes/session_restore.php), wenn der Browser neu gestartet wurde oder die Sitzung auf dem Server
   abgelaufen ist. Der Cookie gilt jetzt 30 Tage statt 24 Stunden (PLC/plc.class.php, remTime) und wird bei jeder Anmeldung neu gesetzt.
 * Fix: Das Token der Backend-Seiten ist für denselben Benutzer in jeder Sitzung gleich: eine Seite, die offen war, als die Sitzung verloren ging,
   kann danach weiter "Fertig" und Drucken senden, statt "Sitzung abgelaufen" zu melden.

2026-10-05 == mySeat v6.17.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Bondrucker in der Küche über einen Raspberry Pi: Der Küchenmonitor legt Bons in eine Warteschlange, ein kleiner Druckdienst auf dem Pi
   (tools/kitchen-pi/) holt sie über web/ajax/print_agent.php ab und druckt sie als ESC/POS (große Schrift, Umlaute, Schnitt) auf den NCR 7197.
   Läuft der Dienst nicht, druckt der Monitor wie bisher über den Browser. Die Disposition druckt weiter über den Browser.
 * New: Der Schalter im Küchenmonitor heißt "Bon bei Fertig": nach "Fertig" wird bei Lieferungen der Lieferschein, bei Abholungen der Küchenbon
   automatisch gedruckt (vorher beim Eingang der Bestellung).
 * New: Küchenmonitor: "Fertig", Drucken und Lupe stehen oben in der Karte unter der Kopfzeile, die unteren 1,5 cm des Bildschirms bleiben frei
   (Wert --bottom-safe in kitchen.css), für Monitore, deren Rand verdeckt ist.

2026-10-05 == mySeat v6.16.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Mitarbeiter-Vorschau der Bestellseite auf der App-Domain: "Bestellseite ansehen" im Bestell-Dashboard, in der Speisekarte und in den
   Lieferservice-Einstellungen öffnet die Seite auf app.amds.at, auch wenn sie für Gäste noch nicht freigegeben ist. Das Backend-Login gilt nur
   auf der Hauptdomain, deshalb trägt der Link ein signiertes Kennzeichen, das zwei Minuten gilt; die Vorschau gilt danach vier Stunden.

2026-10-05 == mySeat v6.15.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Zwei Domains, eine Installation: app.amds.at für Gäste (Bestellseite, Konto, Bestellstatus, Fahrerseite), reservierung.amds.at
   für Backend, Monitore und Tischreservierung. Die Weiche steht in der .htaccess: auf der App-Domain leitet "/" auf die Bestellseite,
   Backend, Anmeldung, Reservierungs-API und Installer gehen an die Hauptdomain (308); alte Bestelllinks auf der Hauptdomain leiten
   mit ihrer Abfrage zur App-Domain weiter.
 * New: config/hosts.inc.php legt die Adressen zentral fest (app_url für Links an Gäste, admin_url für Stornierungs- und Bewertungslinks);
   leer gilt die Adresse der Anfrage.
 * Fix: Bilder der Speisekarte werden mit Pfad statt mit Domain gespeichert (/uploads/menu/...) und gelten auf beiden Domains; früher
   mit Domain gespeicherte Bilder werden beim Öffnen des Editors umgewandelt.

2026-10-05 == mySeat v6.14.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Feiertage, Ruhetage und abweichende Zeiten (Einstellungen > Lieferservice): ein Tag oder Zeitraum, geschlossen oder mit eigenen
   Zeiten, für Lieferung und Abholung oder nur eine von beiden, auf Wunsch jedes Jahr. Ein Eintrag ersetzt an dem Tag die Wochenzeiten,
   der nur für Lieferung oder Abholung geht vor, dann der kürzere Zeitraum. Gäste sehen "heute nicht möglich (Bezeichnung)", Bestellungen
   für diese Tage sind auch im Voraus nicht möglich. Ein Knopf trägt die gesetzlichen Feiertage Niedersachsens als "geschlossen" ein.
 * Fix: Der Warenkorb der Bestellseite läuft am Desktop beim Scrollen mit (eine Abstandsangabe wurde von "inset: auto" überschrieben).

2026-10-05 == mySeat v6.13.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Bestellzeiten für Lieferung und Abholung werden im Backend eingestellt (Einstellungen > Lieferservice): mehrere Zeitfenster pro Tag,
   "Auf alle Tage" kopiert einen Tag, geprüft auf Ende nach Beginn und Überschneidungen. Die Zeiten sind nicht mehr nur eine Anzeige der
   einmaligen Übernahme aus Resmio.
 * New: Bilder der Speisekarte liegen auf dem eigenen Server (uploads/menu): hochladen, ersetzen und entfernen im Gericht-Formular, die
   Bilder werden verkleinert und als WebP gespeichert, nicht mehr benutzte Dateien werden gelöscht.
 * New: "Alle auf den Server holen" übernimmt die bisher fremd verlinkten Bilder in einem Durchgang; fehlgeschlagene werden aufgelistet.

2026-10-05 == mySeat v6.12.1 == amadeushi - http://github.com/amadeushi/myseat

 * New: Lupe in jeder Spalte des Küchenmonitors: zeigt die ganze Bestellung ohne Scrollen, indem Kopf und Gerichte verkleinert werden
   (Gerichte höchstens bis 60 %, danach scrollt die Liste wieder). Ein zweiter Tipp auf die Lupe stellt die normale Größe wieder her.
 * New: Der Name des Gastes steht im Küchenmonitor auch bei Abholungen, um sie auseinanderzuhalten.

2026-10-05 == mySeat v6.12.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Küchenmonitor zeigt bei Lieferungen Name und Postleitzahl des Gastes (zum Durchsprechen der Touren); der Küchenbon trägt Name
   und bei Lieferungen die Postleitzahl, bei Abholungen den Namen.
 * New: Das Druckersymbol ersetzt den Knopf "Bon drucken" in der Küchenkarte und spart Platz für die Gerichte.
 * New: Handbuchseite "Handbuch Konfigurator" (Backend, Menüeditor): wie Symbole und Namen der Zutaten erkannt werden, mit Namens-Tester
   und Symbol-Galerie.
 * New: Tomatensoße ist auf den runden Pizzen im Konfigurator sichtbar.
 * New: Seitliche Leisten im Webshop und Konfigurator lassen sich am Desktop mit der Maus ziehen.
 * Fix: Kundenkonto-Fenster auf dem Handy wird nicht mehr abgeschnitten und springt beim Scrollen nicht mehr.

2026-10-05 == mySeat v6.11.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Disposition im Hochformat (Monitor auf der Seite, ab etwa 1000 x 1500 Pixel; kleinere Hochformat-Bildschirme behalten die
   scrollende Spalte, das Querformat bleibt bei drei Spalten). Bänder von oben nach unten nach Dringlichkeit: fehlgeschlagene Lieferungen
   als rote Zeile, "Neu" mit breiten Karten (Gerichte links, Annehmen-Knöpfe 20/30/45/60 Minuten rechts), die Küche als eine Zeile
   ("3 in der Küche, dringendste: #47 10 Min überfällig", ein Klick klappt die Liste auf), "Fertig, wartet auf Fahrer" (orange ab 5, rot ab
   10 Minuten Wartezeit, mit Text) und "Unterwegs" (Lieferzeit, "5 Min zu spät", unterwegs seit). Jedes Band blättert mit großen Knöpfen
   (Trackball); die Seitengröße richtet sich nach der Höhe des Monitors. Eine neue Bestellung bringt die Seite "Neu" von selbst dorthin,
   solange niemand am Bildschirm arbeitet, sonst blinkt die Leiste; nach 45 Sekunden Ruhe geht jedes Band zurück auf Seite 1. Nur die
   gezeigten neuen Bestellungen halten den Ton an. Die Pausenschalter für Lieferung und Abholung stehen in der Kopfzeile.
 * New: Fahrer zuteilen. Eine fertige Lieferung lässt sich in der Disposition einem Fahrer zuteilen (Fahrer mit aktuellem Standort, mit
   "fährt gerade"/"frei"/"vorgemerkt"; auf Wunsch auch Fahrer ohne Standort) oder umteilen. Sie landet wie bei der Fahrer-App in dessen
   Warteschlange und steht im Protokoll (Funktion shop_dispatch_assign_order). Das Board liefert dafür due_ts, ready_ts, updated_ts,
   driver_id, die Fahrerliste, den Pausenstand und die Fahrzeit.
 * New: Fehlgeschlagene Lieferung zurückholen. "Nochmal zustellen" zeigt den Grund des Fahrers und lässt Straße, PLZ, Ort, Hinweis für den
   Fahrer und Telefon korrigieren; eine geänderte Adresse wird gegen die Liefergebiete neu geprüft (neue Koordinaten und Zone). Danach
   ist die Bestellung wieder fertig und ohne Fahrer im Pool. Der Gutschein der Bestellung wird wieder gebucht (er war beim Fehlschlag
   freigegeben worden), der bezahlte Betrag bleibt, ein Unterschied der Liefergebühr steht nur im Protokoll (shop_dispatch_retry_order).
   Der bisherige Knopf "Zurück in den Pool" an fehlgeschlagenen Lieferungen hat nie funktioniert und ist ersetzt.
 * New: "Lieferschein drucken" und "Gast-Link kopieren" sind zwei gezeichnete Symbole (Drucker, Kettenglied) statt zwei Textknöpfen auf
   jeder Karte.
 * Fix: Die Kopfzeile der Bildschirme bricht um, wenn der Platz fehlt, statt die Zähler zusammenzudrücken.

 * New: Küchenbildschirm blättert. Eine Seite zeigt so viele Bestellungen wie Spalten (4 oder 5); die Reihenfolge richtet sich danach,
   wann eine Bestellung die Küche verlassen muss. Unten eine Leiste mit großen Knöpfen "Zurück" und "Weiter" (bedienbar mit einem
   Trackball, kein Wischen, keine Tastatur nötig; Pfeiltasten und Scrollrad blättern zusätzlich), "Seite 1 von 2" und je ein Kärtchen
   für jede Bestellung auf einer anderen Seite (Nummer, "Sofort", Zeit "raus bis"; orange bei knapper Zeit, rot mit "überfällig").
   Ein Klick auf ein Kärtchen springt auf die Seite. Eine neue Bestellung auf einer anderen Seite löst den Ton einmal aus und ihr
   Kärtchen blinkt, bis die Seite angesehen wurde; die gezeigte Seite springt nicht weg. Nach 45 Sekunden ohne Eingabe geht der
   Bildschirm zurück auf Seite 1, eine leere Seite wird übersprungen. Nur Bestellungen der gezeigten Seite halten den Ton an
   (vorher klingelte der Monitor bei "bis jemand reagiert" weiter, solange eine Bestellung im Überlauf wartete).
 * New: Küchenbildschirm zeigt deutlich, wenn der Gast es so schnell wie möglich will (orangefarbener Streifen "Sofort"), und bei
   Lieferungen die Zeit "Raus bis": Lieferzeit minus Fahrzeit, mit Zähler (orange ab 5 Minuten, rot und "überfällig" danach). Die
   Fahrzeit (Vorgabe 15 Minuten) steht unter Einstellungen > Lieferservice. Die Karten sind verdichtet, damit die Gerichte auch
   auf 768 Pixel Höhe Platz haben. Der Knopf heißt jetzt "Fertig" (vorher "Fertig, ausgegeben").
 * New: Bestellungen pausieren. Im Dashboard Bestellungen stehen zwei Schalter "Lieferung annehmen" und "Abholung annehmen". Aus
   heißt: Pause für 15 Minuten, 30 Minuten, 1 oder 2 Stunden oder bis zum Wiedereinschalten; eine Pause mit Dauer endet von selbst.
   Während der Pause sind neue Bestellungen dieser Art gesperrt (auch für eine spätere Zeit); der Shop und die Kasse zeigen
   "gerade pausiert bis etwa 19:42 Uhr", und eine schon offene Kasse bekommt beim Absenden die Meldung. Bestehende Bestellungen
   bleiben unberührt.
 * New: Jede Position im Warenkorb hat ein Feld "Hinweis für die Küche" (Gerichte ohne Auswahl hatten bisher keins, weil sie ohne
   Produktfenster direkt im Warenkorb landen).

2026-10-05 == mySeat v6.9.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Die Bestellbestätigung an den Gast und die Kopie an das Restaurant gingen nicht raus, wenn im Shop keine Absenderadresse
   eingetragen war (Einstellungen > Lieferservice > E-Mail). Sie nehmen dann wie die Mails des Kundenkontos die E-Mail-Adresse
   aus den Stammdaten (shop_mail_from()). Datei: web/classes/shop_mail.class.php.

2026-10-05 == mySeat v6.9.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Kundenkonto im Bestellshop. Gäste melden sich ohne Passwort mit E-Mail-Adresse oder Handynummer an: Sie bekommen einen
   6-stelligen Code und einen Link (bei SMS ein Kurzlink über YOURLS, nur im GSM-Alphabet und in einer SMS; ohne YOURLS nur der
   Code). Code und Link gehören zu einer Anmeldung, wer einen nutzt, entwertet den anderen; beide gelten 10 Minuten, der Code
   hält 5 Fehlversuche aus. Die Seite hinter dem Link (order/anmelden.php) zeigt nur einen Knopf, damit Mail-Scanner und
   Linkvorschauen ihn nicht verbrauchen. Codes und Sitzungen liegen nur als Hash in der Datenbank, die Antwort verrät nie, ob es
   ein Konto gibt, und es gibt Grenzen je Adresse (3 in 15 Minuten), je Besucher (10 pro Stunde) und ein Tageslimit für Anmelde-SMS.
   Das Konto ist die bestätigte Nummer oder Adresse: Die früheren Bestellungen und die Stempel werden über dieselben Schlüssel
   gefunden wie bei der Stempelkarte, es ist nichts zu übernehmen. Eine zweite Angabe lässt sich später bestätigen und
   ergänzen. Im Konto: Bestellungen mit "Nochmal bestellen" (Preise von heute, nicht mehr verfügbare Gerichte und neue Preise
   werden genannt), Favoriten (Herz am Gericht und in jeder Warenkorbzeile, auch für eine selbst belegte Pizza, dazu eine
   Favoritenzeile über der Karte) und die Stempelkarte. Abmelden, auf allen Geräten abmelden und Konto löschen (Bestellungen
   bleiben aufbewahrt). In der Kasse füllt ein angemeldeter Gast Name, Telefon, E-Mail und Adresse der letzten Bestellung aus.
   Einstellungen: Einstellungen > Lieferservice > Kundenkonto (an/aus, Code auch per SMS, Anmelde-SMS pro Tag, Vorgabe 100).
   Neue Tabellen tp_shop_accounts, tp_shop_login_codes, tp_shop_sessions, tp_shop_favorites sowie die Spalten
   tp_shop_order_items.variation_id und tp_shop_orders.guest_key/guest_key2 legt das System beim ersten Aufruf selbst an.
   Bestellpositionen speichern jetzt zusätzlich die IDs von Variante und Optionen, damit sich eine Bestellung sicher wiederholen
   lässt (ältere Bestellungen werden über die Titel zugeordnet). Dateien: web/classes/shop_account.class.php,
   order/konto.js, order/konto.css, order/anmelden.php.
 * New: Stempel gibt es nur noch mit Kundenkonto. Eine Bestellung merkt sich das Konto, unter dem sie aufgegeben wurde
   (tp_shop_orders.account_id); nur solche Bestellungen bekommen einen Stempel, und zwar auf der Karte des Kontos, auch wenn in
   der Kasse eine andere Nummer steht. Der Stempel-Gutschein wird ebenfalls über die Schlüssel des Kontos geprüft. Im Warenkorb
   und in der Kasse steht für Gäste ohne Anmeldung ein dezenter Hinweis, wie viel Stempel-Guthaben ihnen bei dieser Bestellung
   entgeht. Ist das Kundenkonto ausgeschaltet, gilt die Stempelkarte wie bisher.
 * New: Reiter "Meine Daten" im Konto: Name, Telefonnummer (Kontakt, keine zweite Anmeldung) und Lieferadresse mit Hinweis für den
   Fahrer. Die Adresse wird nur gespeichert, wenn dorthin geliefert wird, und zeigt gleich Liefergebühr und Mindestbestellwert.
   Beim Anmelden landet sie im Feld "Liefert ihr zu mir" der Shopseite (Prüfung, Gebühr und Mindestbestellwert im Warenkorb) und
   in der Kasse. Die Kasse füllt außerdem Telefon, E-Mail und Name aus der Anmeldung vor. Das Konto lernt Name und Nummer aus
   der ersten Bestellung (Spalten tp_shop_accounts.contact_phone/contact_mail/addr_*, tp_shop_login_codes.target_plain).
 * Fix: Die Anmelde-Mail ging nicht raus, wenn im Shop keine Absenderadresse eingetragen war ("Senden nicht möglich"). Mails
   des Kontos und der Stempelkarte nehmen dann die E-Mail-Adresse aus den Stammdaten (shop_mail_from()).
 * Fix: Die Kasse zeigt den Stempelstand nur noch dem angemeldeten Gast. Wer eine fremde Nummer eintippt, sieht nicht mehr,
   wie viele Stempel sie hat (ein vorhandener Gutschein wird weiter abgezogen und angezeigt, denn er gilt für die Bestellung).
   Ohne Anmeldung zeigt die Kasse den allgemeinen Hinweis und einen Link zum Anmelden. Die Statusseite bekommt einen Hinweis
   auf das Konto.

2026-10-05 == mySeat v6.8.2 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Der Wunschpizza-Konfigurator trägt jetzt die Farben des Shops. Die Schaltfläche "In den Warenkorb" ist Gold mit
   dunkler Schrift wie im Warenkorb, Kopf- und Fußleiste sind schwarz mit feiner Goldlinie, Zurück, "Neu belegen" und die
   Mengenwahl im Shop-Stil, gewählte Teigsorte, Zähler und Haken dunkel mit Gold, der Rahmen der gewählten Zutat ein gedecktes
   Gold. Pizza, Holztisch, Zutaten-Symbole, Soßen-Schälchen und das Pergament-Tablett sind unverändert, ebenso die rote
   Markierung bei fehlenden Pflichtangaben (order/pizza.css).

2026-10-05 == mySeat v6.8.1 == amadeushi - http://github.com/amadeushi/myseat

 * New: Stempelkarte, Mails und Gutschein-Regel überarbeitet. Die Mails nach jedem Stempel und bei voller Karte sprechen
   den Gast mit Vornamen an, zeigen die Stempelkarte mit den goldenen Zeus-Stempeln als Bild (order/mail/stempel-N-von-5.png,
   für fünf Stempel pro Karte) und haben für den Gutschein einen goldenen Betrags-Kasten, im Stil der Bestellbestätigung
   mit Gruß und Anbieterangaben. Der Gutschein wird jetzt immer komplett eingelöst: Er gilt ab einem Warenwert in Höhe
   seines Betrags (Mindestbestellwert des Gutscheins), einen Rest-Gutschein gibt es nicht mehr. Der Code steht in der Mail
   und lässt sich im Gutscheinfeld der Kasse von Hand eingeben; die Vorschau dort prüft persönliche Codes mit Telefon und
   E-Mail der Kasse, die Meldungen sagen, wenn ein Code zu einer anderen Nummer gehört. Die Karte in der Kasse zeigt, was
   bis zum Mindestwert fehlt. SMS-Text angepasst.
 * Fix: Der Knopf zum Shop in den Stempel-Mails fehlte, wenn die Mail aus dem Backend entstand (Personal setzt
   "erledigt"); die Adresse kommt jetzt aus shop_site_url().

2026-10-05 == mySeat v6.8.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Stempelkarte im Bestellshop (nach dem Vorbild der Lieferando-Stempelkarte). Jede abgeschlossene Bestellung
   ("erledigt" im Backend) ist ein Stempel; Test-, stornierte und fehlgeschlagene Bestellungen zählen nicht. Der Gast
   wird wie bei den Gutscheinen an Telefonnummer und E-Mail der Bestellung erkannt. Ist die Karte voll (5 Stempel),
   entsteht ein persönlicher Gutschein über 10 % der Warenwerte dieser Bestellungen: ein Gutschein des eigenen
   Gutscheinsystems (Code STEMPEL-..., fester Betrag, einmal einlösbar, an die Gast-Schlüssel gebunden). Stempel gelten
   12 Monate, der Gutschein 90 Tage. Er wird bei der nächsten Bestellung automatisch abgezogen, es sei denn, der Gast gibt
   einen eigenen Code ein; wird nur ein Teil gebraucht, entsteht für den Rest ein neuer Gutschein mit gleichem Ablauf, eine
   stornierte Bestellung stellt den ursprünglichen Gutschein wieder her. Für jeden Stempel geht eine Mail an den Gast, für
   eine volle Stempelkarte eine Mail oder (ohne E-Mail) eine SMS. Neu: Tabelle tp_shop_stamps, Spalten source, guest_key,
   guest_key2, parent_id an tp_shop_coupons (werden selbst angelegt); Schnittstelle order/api.php op=stamp_state;
   Einstellungen stamp_on, stamp_percent, stamp_goal, stamp_months, voucher_days (Backend: Einstellungen, Lieferservice,
   "Stempelkarte"). Optik: Zeus als goldener Stempel im Ring "AMADEUS DELIVERY" (order/stempel.css, stempel.js,
   zeus-stamp.png); in der Kasse erscheint die Karte, sobald Telefon oder E-Mail eingegeben sind, auf der Statusseite
   schlägt der neue Stempel einmal auf.

2026-10-05 == mySeat v6.7.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Kurzlink für die gemeinsame Bestellung. Sobald eine Gruppe läuft, legt der Server einmal einen Kurzlink über das
   eigene YOURLS an (wie beim Absagelink, Ablauf nach 24 Stunden) und speichert ihn am Korb (tp_shop_baskets.short_url,
   wird selbst angelegt). Das Teilen-Feld und der Teilen-Dialog zeigen ihn statt des langen Links; ist YOURLS aus oder
   antwortet nicht, bleibt der lange Link. Schnittstelle: order/api.php op=basket_link.

2026-10-05 == mySeat v6.6.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Gemeinsame Bestellung: Hat jemand den Warenkorb geändert, während bei der bestellenden Person noch eine ältere
   Kasse offen war (zum Beispiel nach dem Wiedereröffnen), wurde mehr bestellt als angezeigt. Die Kasse merkt sich jetzt
   den Stand des Korbs (Fingerabdruck aus Status, Personen und Mengen, op=create mit rev); hat er sich geändert, wird
   nichts abgeschickt und die Person bekommt den Hinweis, die Seite neu zu laden und die Bestellung zu prüfen.

2026-10-05 == mySeat v6.6.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Gemeinsam bestellen im Bestellshop. Ein Gast startet im Warenkorb oder über den Knopf in der Kopfzeile eine
   gemeinsame Bestellung, gibt seinen Namen ein und teilt den Link. Wer den Link öffnet, nennt seinen Namen und füllt
   den gemeinsamen Warenkorb mit seinen Gerichten (auch mit dem Wunschpizza-Konfigurator). Der Warenkorb ist nach Personen
   getrennt, jede Person sieht ihre Zwischensumme, ändern kann sie nur die eigenen Gerichte, die bestellende Person alle.
   Die Ansicht aktualisiert sich alle paar Sekunden. Eine Person schließt den Warenkorb ab (danach ist er gesperrt),
   geht normal zur Kasse und bezahlt, auch online. Auf dem Bon steht bei jedem Gericht "für <Name>", die Bestellnotiz
   nennt alle Teilnehmer. Der Korb verfällt sechs Stunden nach der letzten Aktivität. Neue Tabellen (werden selbst
   angelegt): tp_shop_baskets, tp_shop_basket_members, tp_shop_basket_lines; Schnittstelle: order/api.php op=basket_*.

2026-10-04 == mySeat v6.5.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: Soßentöpfchen im Wunschpizza-Konfigurator waren zu klein. Die Schälchen (ca. 125 ml, rund 6 cm) werden jetzt im
   Verhältnis zur gezeichneten Pizza dargestellt (rund ca. 22 %, Flammkuchen ca. 18 % des Teigdurchmessers, begrenzt auf
   46 bis 96 px) und wachsen mit der Darstellung. Bei der runden Pizza stehen sie auch auf dem Handy als Spalte im freien
   Tischstreifen neben dem Brett, ohne die Pizza zu verkleinern; beim breiten Flammkuchen auf dem Handy bleiben sie als
   Reihe darunter. Die Größe passt sich bei Drehen und Größenänderung des Fensters an.

2026-10-04 == mySeat v6.5.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Flammkuchen im Wunschpizza-Konfigurator. Das Gericht bekommt im Speisekarten-Editor statt des Hakens die
   Auswahl "Wunschpizza-Konfigurator": Aus / Pizza (rund) / Flammkuchen (oval, extra dünn, Holzbrett); gespeichert
   als tp_shop_products.configurator 0 / 1 / 2. Beim Flammkuchen liegt der Teig als flaches Oval auf einem länglichen
   Holzbrett, darunter Tomatensoße, darüber die Käseschicht ("Inklusive: Tomatensoße, Käse"), und eine Portion
   legt vier gespiegelte Teile (links/rechts, oben/unten) statt sechs im Kreis.
 * New: Soßen zum Dippen stehen als Schälchen mit ihrer Soße neben dem Brett (Spalte rechts auf breitem Bildschirm,
   Reihe darunter auf dem Handy) statt auf der Pizza.
 * New: unter jeder Wunschpizza liegt die erste Käseschicht bereits (bei der veganen Pizza oder einem veganen Teig
   Pizzaschmelz); "Doppelt Käse" legt eine zweite Schicht darüber. Unter der Pizza steht "Inklusive: ...".
 * New: der Dinkel-Roggen-Teig (Variantenname mit Dinkel, Roggen oder Vollkorn) hat einen dunkleren Boden mit Kleieflocken
   und Haferkörnern, der beim Wechsel der Teigart sofort getauscht wird.
 * Fix: Soßenfarben nach den echten Soßen: Sambal Hollandaise gelb mit leichtem Rotstich und Sambal-Flecken, Barbecue
   rötlich braun, Sticky Korean BBQ dunkelbraun und glänzend mit Sesam.

2026-10-03 == mySeat v6.4.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Wunschpizza-Konfigurator im Bestellshop. Ein Gericht bekommt im Speisekarten-Editor den Haken "Als Wunschpizza
   anbieten (Konfigurator)"; dann steht auf der Karte "Belegen", und der Gast belegt einen rohen Teigling selbst
   (order/pizza.js, order/pizza.css): Holztisch, Teigling auf der Schaufel, gemalte Zutaten in einer Zutatenliste nach
   den Optionsgruppen des Gerichts. Antippen legt die Zutat auf den Teig, jede Portion verteilt sich in sechs Teilen
   im 60-Grad-Abstand (symmetrisch), Soßen als Wirbel. Der Konfigurator füllt dieselbe Warenkorbposition wie der
   normale Produktdialog (Optionen, Mengen, Teigart), Preise und Grenzen rechnet weiter der Server; die Küche liest
   die Zutaten wie bisher. Ohne den Haken, oder wenn pizza.js nicht lädt, bleibt der normale Dialog.
 * New: jede Option einer Zubehörgruppe hat ein Symbol für den Konfigurator (Spalte tp_shop_group_items.icon, leer =
   automatisch nach dem Namen über shop_item_icon(), "none" = kein Belag); das Gericht hat tp_shop_products.configurator.
   Beide Spalten legt shop_ensure_schema() an. Im Gruppen-Editor gibt es dafür eine Auswahl "Symbol".
 * New: PRODUCT.md (Impeccable-Produktkontext) mit Nutzern, Zweck und Randbedingungen des Systems.

2026-10-03 == mySeat v6.3.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Sperrzeiten des Tischplans wirken jetzt auch bei der Online-Verfügbarkeit "Nach Zählung". An einem Tag,
   an dem ein Bereich gesperrt ist, verkleinert maxCapacity() die Grenzen für Plätze und Tische um den Anteil,
   den dieser Bereich am Tischplan hat (tp_closed_share() in tableplan_assign.class.php). Anteilig und nicht
   absolut, weil die Outlet-Grenzen meist unter den Plätzen des Plans liegen. Gilt für die Online-Buchung, das
   Backend und das Dashboard. Bereits gebuchte Reservierungen werden nicht verschoben. Bei "Nach Tischplan"
   ändert sich nichts, dort entscheidet der Plan selbst.
 * New: im Backend-Formular für Reservierungen (resform.js) werden Tische eines an diesem Tag gesperrten Bereichs
   nicht mehr angeboten, auch nicht grau in der Ansicht "Alle", und ein Bereich, dessen Tische alle gesperrt
   sind, fehlt in der Bereichsauswahl. Ein bereits gewählter Tisch in einem gesperrten Bereich bleibt sichtbar
   und lässt sich jetzt abwählen (vorher war sein Chip deaktiviert).
 * Fix: der Hinweis über den Sperrzeiten im Tischplan sagte bei "Nach Zählung", Sperrzeiten würden nicht
   berücksichtigt. Er beschreibt jetzt die anteilige Verkleinerung der Grenzen.

2026-10-03 == mySeat v6.2.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Tischplan, Einstellung "Gesperrte Bereiche im Tischplan ausblenden". Ist sie an, fällt der Reiter eines
   Bereichs an den Tagen weg, an denen er gesperrt ist (z. B. der Außenbereich im Winter). Nur die Ansicht: im
   Bearbeitungsmodus bleiben alle Bereiche sichtbar, und sind an einem Tag alle gesperrt, bleiben auch alle
   sichtbar. Reservierungen, Sperrzeiten und die Online-Verfügbarkeit ändern sich nicht (Schlüssel
   hide_closed_areas in tp_settings, ajax/tp.php setting_save / load).
 * Fix: beim Anlegen eines Sperrzeitraums im Tischplan gab es keine sichtbare Rückmeldung: die Meldung stand
   unter dem gesamten Plan, außerhalb des Bildschirms. Fehler erscheinen jetzt direkt unter dem Button, die
   Seitenmeldung klebt am unteren Fensterrand. Zusätzlich wird geprüft, dass "bis" nicht vor "von" liegt.
 * Fix: Sperrzeiten wirken nur bei der Online-Verfügbarkeit "Nach Tischplan" (tp_online_fits() entscheidet im
   Modus "Nach Zählung" nicht), was nirgends stand. Über den Sperrzeiten erscheint jetzt ein Hinweis, solange
   der Modus "Nach Zählung" ist.
 * Fix: /order/ zeigte sich angemeldeten Mitarbeitern immer (Vorschau), auch ohne den Haken "Bestellseite für
   Gäste sichtbar", ohne dass es erkennbar war. Jetzt steht in dem Fall ein Banner "Vorschau für Mitarbeiter:
   Gäste sehen diese Seite nicht" auf der Seite, und die Einstellung erklärt es. Für Gäste gilt unverändert
   "Bestellen kommt bald" (HTTP 503).

2026-10-02 == mySeat v6.1.3 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: abgelaufene Absage-Kurzlinks wurden in YOURLS nie gelöscht. Das Plugin "Expiry" findet den Link, indem
   es YOURLS_SITE + "/" von der übergebenen Adresse abschneidet. Dieses YOURLS ist als http:// konfiguriert,
   unsere Links sind https://, also wurde die Adresse nicht gekürzt, und der Ablauf landete unter einem
   kaputten Keyword (z. B. "httpsamdsatabc12345"), das zu keinem Link gehört. Beim Ablauf löschte das Plugin
   dieses Phantom-Keyword, der echte Link blieb, und der Prune meldete trotzdem "success: pruned". Die
   Statusabfrage hatte denselben Fehler und zeigte deshalb immer einen Ablauf an. Jetzt bekommt das Plugin
   das nackte Keyword (sms_yourls_keyword()), abgelaufene Links werden beim Aufruf und beim stündlichen Prune
   wirklich gelöscht.
 * Fix: der stündliche Prune prüft jetzt selbst, ob er etwas getan hat (die ältesten Absage-Links dürfen
   danach nicht mehr "beyond expiration" sein) und schreibt andernfalls eine Zeile ins Fehlerlog.
 * Hinweis zum Betrieb: die bestehenden Absage-Links in YOURLS wurden einmalig neu gesetzt (Ablauf am Morgen
   nach dem Reservierungstag), Altlinks zu vergangenen oder stornierten Reservierungen wurden gelöscht.

2026-10-02 == mySeat v6.1.2 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: im Reservierungsformular (web/js/resform.js) konnte der Speichern-Button nach einem abgebrochenen
   Absenden gesperrt bleiben, bis die Seite neu geladen wurde. Die Formularprüfung sperrte den Button
   sofort, danach konnte jQuery Validate das Absenden noch abbrechen. Der Button wird jetzt erst gesperrt,
   wenn das Absenden wirklich durchgeht, und beim Zurück-Navigieren (bfcache) wieder freigegeben.

2026-10-02 == mySeat v6.1.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: auf den Gästeseiten api/cancel.php (Reservierungsseite aus der Bestätigungsmail, Notiz) und
   api/request.php (Freigabeseite fürs Personal: Name, Telefon, E-Mail, Notiz) erschienen Umlaute und
   Sonderzeichen als "&uuml;" usw. Gast-Text wird in der Datenbank entity-kodiert abgelegt
   (escapeInput() in database.class.php), und diese beiden Seiten escapten ihn beim Anzeigen ein zweites
   Mal. Die Werte werden dort jetzt erst dekodiert und dann escaped (wie schon bei Mail, SMS und
   Kalender-Export); der Schutz vor eingeschleustem HTML bleibt erhalten, bestehende Reservierungen sind
   sofort mitkorrigiert.

2026-10-02 == mySeat v6.1.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Sipgate-Webhook (order/sipgate_webhook.php) authentifiziert jetzt per geteiltem Schlüssel in der
   Webhook-URL statt per HTTP Basic Auth, die Sipgate offenbar nicht zuverlässig sendet - verlangt POST und
   liest event/direction/from nur noch aus dem authentifizierten Request-Body. Neue Diagnoseseite
   (order/sipgate_diagnose.php, hinter Login) zeigt den Status der letzten Anfrage.
 * New: Rufnummernübernahme (bisher nur in der Kasse) gibt es jetzt auch beim Anlegen einer neuen
   Reservierung (Einstellungen > neue Reservierung) - derselbe eingehende-Anruf-Banner mit
   "Übernehmen"-Button trägt die Nummer ins Telefonfeld ein, da ein und dieselbe Telefonleitung sowohl
   Bestellungen als auch Reservierungen entgegennimmt.
 * Fix: eingehende Anrufer-Rufnummern von Sipgate kamen teils ohne führendes "+" an (z. B. "4915123456789"),
   wodurch weder der Kassen-Abgleich "Zuletzt bestellt" noch die neue Übernahme bei Reservierungen die
   Nummer wiedererkannten. shop_record_incoming_call() rekonstruiert das "+" jetzt für deutsche/
   österreichische Nummern (Mobil und Festnetz gleichermaßen), inklusive der "00"-Präfix- und der
   doppelten-Vorwahl-Null-Falle.
 * Fix: Fahrer-App (order/driver.php) - ein Download-Rebuild bei jedem 20-Sekunden-Abruf konnte eine
   angefangene "Fehlgeschlagen"-Begründung oder einen scharfgestellten Bestätigen-Button lautlos verwerfen;
   rendert jetzt per Diff wie die übrigen Monitore. "Link ungültig" zeigt jetzt einen Anrufen-Button statt
   in eine Sackgasse zu führen. "Fehlgeschlagen" ist nicht mehr so prominent wie "Zugestellt", eine
   gesperrte "Starten"-Kachel ist jetzt klar als gesperrt erkennbar statt nur leicht abgedunkelt, und zwei
   Textgrößen wurden auf die dokumentierte Skala gebracht.
 * Fix: Speisekarten-Editor (Einstellungen > Speisekarte) - natives Browser-confirm()/beforeunload beim
   Verwerfen ungespeicherter Änderungen ist durch einen themenkonformen Dialog ersetzt; eine Kategorie zu
   löschen warnt jetzt mit der Anzahl betroffener Gerichte statt pauschal zu fragen. Das
   Gutschein-Formular ist in Abschnitte (Rabatt/Gültigkeit/Limits) gegliedert statt 14 Felder ohne
   Gliederung zu zeigen; der Zubehör-Preisfaktor bei Varianten hat jetzt eine sichtbare Erklärung statt nur
   eine Hover-Tooltipp. Eingabefelder sind jetzt 16px groß (vorher löste das Fokussieren auf iOS einen
   Zoom aus) und die kleinen Werkzeug-Buttons haben jetzt 44px Touch-Fläche statt 32px.
 * Fix: Sicherheitslücke in zwei Autovervollständigungs-Endpunkten (web/ajax/autocomplete.php,
   web/ajax/autocomplete_res.php) behoben - der Suchbegriff landete ungeprüft in der SQL-Abfrage.
 * Fix: an mehreren Stellen (Speisekarte, Kasse, Zonen-Editor, Gruppenbestellung) verschwand die Beschriftung
   eines Buttons beim Hovern, weil eine allgemeine Hover-Regel nur Hintergrund oder nur Textfarbe setzte und
   die jeweils andere Eigenschaft von einer globalen Button-Hover-Regel mit einer dazu passenden Farbe
   überschrieben wurde (z. B. goldener Text auf goldenem Hintergrund). Alle gefundenen Stellen korrigiert.

2026-10-01 == mySeat v6.0.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Fahrer-App erlaubt jetzt Mehrfach-Annahme aus dem Pool - ein Fahrer übernimmt mehrere Lieferungen
   in seine eigene Warteschlange und startet jede einzeln (shop_driver_start_order()), damit immer nur
   ein Gast gleichzeitig die Route live mitverfolgen kann. Neu: "Pausieren" legt eine gestartete Lieferung
   zurück in die eigene Warteschlange (shop_driver_pause_order()), ein "Fehlgeschlagen"-Button mit
   Freitext-Grund für Lieferungen, die nicht abgeschlossen werden können (neuer Status 'failed', eigene
   Spalte/Farbe in Disposition und Bestellungen-Liste, fail_reason-Spalte).
 * New: "Bestellungen" hat jetzt einen dritten Filter "Abgeschlossen" (erledigt/storniert/fehlgeschlagen
   getrennt ausgewiesen) und einen "Bestellung erfassen"-Link zur neuen POS-Oberfläche.
 * New: POS-Oberfläche (Bestellungen > "Bestellung erfassen") zum Eintippen telefonischer oder nicht
   technisch angebundener Bestellungen - nutzt dieselbe Speisekarte, Preislogik und Liefergebiets-Prüfung
   wie der Gast-Shop (shop_create_manual_order()), inklusive Produktdialog mit Pflicht-/Zusatzoptionen,
   Suche, Warenkorb mit editierbaren Notizen und Zeilen-Korrektur per Antippen. Bestellungen aus dieser
   Oberfläche laufen mit source='phone' normal in Disposition/Küchenmonitor ein.
 * New: Gäste-Bestellhistorie nach Telefonnummer (shop_guest_history()) mit "Diese Bestellung übernehmen"
   in der POS-Oberfläche - ordnet wiederkehrende Gäste anhand ihrer letzten Bestellungen automatisch zu,
   ohne eigene Gästedatenbank.
 * New: Sipgate-Anrufintegration (Einstellungen > Lieferservice) zeigt eingehende Anrufe als Banner in
   der POS-Oberfläche, inklusive Rufnummer zum direkten Übernehmen ins Telefonfeld.
 * Fix: Statusmeldungen (Bestellungen, POS, Disposition, Küchenbildschirm) unterscheiden jetzt sichtbar
   zwischen Fehler/Erfolg/Zwischenstatus statt immer gleich grau anzuzeigen; native confirm()/alert()/
   prompt()-Dialoge sind durch themenkonforme Dialoge ersetzt (unsichtbar im Vollbildbetrieb).
 * Fix: Disposition und Küchenbildschirm zeigen jetzt einen Hinweis, wenn eine Spalte über den sichtbaren
   Bereich hinaus Bestellungen enthält, statt sie lautlos verschwinden zu lassen; "verspätet" ist jetzt
   farblich und als Text von "fehlgeschlagen" unterschieden statt denselben roten Rahmen zu teilen.
   Beide Monitore rendern Karten jetzt per Diff statt bei jeder Aktualisierung alles neu aufzubauen,
   damit eine laufende Bestätigung oder die Scroll-Position nicht alle paar Sekunden zurückgesetzt wird.
 * Fix: die Gäste-Statusseite (order/status.php) zeigt "fehlgeschlagen"/"storniert" jetzt farblich abgesetzt
   statt in derselben Gestaltung wie jede andere Statusmeldung; "angenommen" hat jetzt einen eigenen
   Fortschrittsschritt (vorher keine sichtbare Bewegung gegenüber "neu"); ein ungültiger/abgelaufener Link
   zeigt jetzt einen deutlichen Anruf-Button statt nur eines unauffälligen Links.
 * Fix: alter Bootstrap-Fokus-Schimmer (blaues Leuchten auf Eingabefeldern) entfernt, betraf Installer,
   Bestellbestätigung und das Gäste-Reservierungswidget.
 * Fix: Radius-, Farb- und Schriftgrößen-Werte in order/shop.css auf die dokumentierten Design-Tokens
   konsolidiert (siehe DESIGN.md), analog zur bereits bestehenden Konsolidierung von theme-dark.css.

2026-10-01 == mySeat v5.1.0 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: der Fahrer-App-Annahme-Bug vom letzten Release ist behoben - shop_driver_claim_order() prüfte
   bisher nicht, ob das anschließende Setzen auf "unterwegs" wirklich geklappt hat. Schlug das fehl,
   blieb die Lieferung dem Fahrer zugewiesen, aber für Pool und Fahrer-App gleichzeitig unsichtbar.
   Jetzt wird der Status neu geprüft und ein klarer Fehler statt eines falschen Erfolgs gemeldet.
 * New: Disposition kann eine unterwegs befindliche Lieferung jetzt per Klick zurück in den offenen
   Pool legen, unabhängig vom zugewiesenen Fahrer - für den Fall, dass ein Fahrer nicht ausliefern kann.
 * New: Fahrer-Verwaltung (Einstellungen > Lieferservice) zeigt jetzt "zuletzt gesehen" je Fahrer an,
   um eine falsch eingetragene Traccar-Geräte-ID von einer Funkstille unterscheiden zu können.
 * New: "Annehmen" in der Fahrer-App verlangt jetzt eine doppelte Bestätigung (Verklicken passiert
   leicht); die Disposition hat einen "Gast-Link kopieren"-Button direkt an jeder Bestellung.
 * Fix: Testbestellungen (Bestellungen > "Test: Lieferung") bekamen bisher die Koordinate 0/0, wodurch
   die Gast-Statusseite nie eine Karte zeigen und die Bestellung nie eine Lieferzone auflösen konnte.
 * New: "Test: Lieferung" fragt jetzt optional nach einer echten Adresse (Straße, PLZ, Ort), die wie
   im echten Checkout geocodiert wird - leer lassen übernimmt wie bisher die Restaurant-Adresse.
 * Fix: shop_origin() gab seit der Mehrfachkandidaten-Umstellung (v4.9.0) versehentlich das volle
   5er-Array von shop_geocode() zurück statt nur [lat, lng]. order/track.js reichte das direkt als
   Leaflet-Koordinate durch, was beim ersten Kartenpin einen Fehler warf und die gesamte Karte auf
   der Gast-Statusseite leer ließ (weder Pins noch Kacheln) - betraf jede Lieferung mit konfigurierter
   Restaurant-Adresse.
 * Fix: die Kartenkacheln blieben in Firefox komplett weiß - ein CSS-filter (Dark-Mode-Invertierung)
   auf einem Container mit transform-animierten Kindern (Leaflets Kacheln) wird dort nicht sauber
   kompositiert. order/shop.css promotet den Kachel-Layer jetzt auf eine eigene Compositing-Ebene.
 * New: order/tile_proxy.php lädt und cached OpenStreetMap-Kacheln jetzt serverseitig, statt dass
   jeder Gast-Browser sie direkt von tile.openstreetmap.org holt - OSM sieht dadurch nicht mehr die
   IP-Adresse jedes Gasts, nur noch die des eigenen Servers. Schreibt atomar (Temp-Datei + rename),
   damit ein paralleler Request nie eine halb geschriebene Kachel zu sehen bekommt (das verursachte
   anfangs vereinzelt ebenfalls weiße Kacheln). Der dadurch überholte IP-Hinweistext auf der
   Gast-Statusseite ist entfernt.

2026-10-01 == mySeat v5.0.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Fahrer-App ohne eigenen Traccar-Server - order/driver_gps.php spricht das OsmAnd-Protokoll
   direkt, die Traccar-App auf dem Fahrer-Handy zeigt einfach auf diese URL. Kein Login: die in der
   App frei wählbare Geräte-ID identifiziert den Fahrer, einmalig in Einstellungen > Lieferservice
   einem Namen zugeordnet (neue Tabellen tp_shop_drivers, tp_shop_driver_positions).
 * ACHTUNG, ERSETZT das bisherige Modell: order/driver.php verschickte bisher einen Token-Link an
   EINEN Fahrer für EINE Bestellung (Disposition > "Fahrer-Link kopieren"/WhatsApp) - das entfällt.
   Jeder Fahrer bekommt stattdessen einmalig einen festen Link (order/driver.php?device=<Geräte-ID>)
   zum Speichern auf dem Homescreen; dort sieht er eine offene Auftragsliste (Gebiet/PLZ, Positionen,
   Betrag, Wunschzeit) und nimmt sich selbst eine Lieferung (atomar, kein Doppel-Annehmen möglich).
   Nach der Annahme wie bisher Adresse/Telefon/Bestellung/Kassieren/"Route öffnen", dazu "Zugestellt"
   und neu "Zurück in den Pool", falls er doch nicht ausliefern kann.
 * Die Disposition (disposition.php) hat jetzt eine Fahrer-Karte (Button oben rechts): alle aktiven
   Fahrerpositionen gleichzeitig, mit der Lieferung, die sie gerade haben. Setup erfordert, dass
   mindestens ein Fahrer mit Geräte-ID angelegt und die Traccar-App entsprechend konfiguriert ist -
   bis dahin bleibt die Liste leer, nichts bricht.
 * Umgesetzt mit /impeccable shape.

2026-10-01 == mySeat v4.10.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: Liefergebiete-Editor im Backend (Einstellungen > Lieferservice > "Liefergebiete-Editor öffnen",
   web/main_page.php?p=11) - Liefergebiete können jetzt direkt als Polygon auf einer Karte gezeichnet,
   in ihrer Form bearbeitet und gelöscht werden, statt nur einmalig aus Resmio übernommen zu werden.
   Alle aktiven Gebiete sind gleichzeitig sichtbar (je eigene Farbe), überschneiden sich zwei Gebiete,
   zeigt ein Hinweis, welches davon laut bestehender Regel (günstigere Liefergebühr gewinnt) tatsächlich
   greift - die Zuordnungsregel selbst bleibt unverändert. Name/Liefergebühr/Mindestbestellwert/aktiv
   bleiben wie bisher direkt bearbeitbar. Umgesetzt mit /impeccable shape.
 * Leaflet.draw (vendoriert in web/js/leaflet/, wie das schon vorhandene Leaflet selbst) treibt das
   Zeichnen/Editieren der Eckpunkte an; die neuen shop_zone_create()/shop_zone_save_shape()/
   shop_zone_delete()/shop_zones_overlaps() in web/classes/shop.class.php und der neue Endpunkt
   web/ajax/shop_zones_admin.php gehören dazu

2026-10-01 == mySeat v4.9.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: wenn die Adressprüfung (Menü-Schnellcheck und Kasse) mehr als eine echte, lieferbare Straße zu
   der eingegebenen Adresse findet (z.B. "Goschentor" trifft auch auf "Goschenstraße" zu), erscheint
   jetzt eine kurze Auswahlliste statt automatisch zu raten - ein Klick übernimmt PLZ und Liefergebiet
   des gewählten Treffers, die eingegebene Straße bleibt dabei unverändert. Ein einzelner Treffer wird
   weiterhin automatisch übernommen, kein zusätzlicher Klick im Regelfall. Umgesetzt mit /impeccable
   shape.
 * shop_geocode() fragt Nominatim jetzt mit mehreren Treffern ab (vorher nur der einzelne "beste");
   neue Spalte candidates auf tp_shop_geocache, angelegt automatisch wie die anderen Tabellen der App

2026-10-01 == mySeat v4.8.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: the delivery-zone address check (order/index.php quick check and order/checkout.php) now
   auto-fills the PLZ and corrects the street's spelling as soon as an address resolves - Nominatim/
   Google's own postcode and normalized road name come back with a successful zone check, so a guest
   only has to type Straße + Ort (PLZ is filled in for them, or can still be typed for a more precise
   match on an ambiguous street name). shop_find_zone() no longer requires a PLZ to attempt a lookup;
   placing an order still needs one, filled in either by the guest, by this auto-fill, or as a last
   resort from what the geocoder itself matched
 * New columns on tp_shop_geocache (postcode, road), created automatically like the app's other
   tables - nothing to do on the server

2026-09-30 == mySeat v4.7.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: the "Liefert ihr zu mir?" quick check on the menu page (order/index.php) now shows the
   delivery fee and minimum order of the resolved zone right away, instead of only a generic "Wir
   liefern zu dir" - the cart's Mindestbestellwert bar, the checkout-button hint and the delivery-fee
   line all switch to the zone's real numbers as soon as an address is checked, so a guest is not
   surprised by a different amount at checkout
 * The what3words and Google key cards in Einstellungen > Lieferservice each got a "Verbindung
   prüfen" button (v4.7.0, undocumented until now) that tests the stored key against the real API
   and shows its own error message (e.g. what3words' plan/quota errors, Google's REQUEST_DENIED /
   OVER_QUERY_LIMIT), instead of only surfacing a problem once a guest hits it live

2026-09-30 == mySeat v4.7.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: the delivery-zone address check (order/index.php quick check and order/checkout.php) now
   falls back to Google Geocoding when OpenStreetMap/Nominatim cannot find an address - a paid
   fallback only, never the default path, so a normal lookup Nominatim already answers costs
   nothing.
 * New: a what3words escape hatch for addresses with no real street (a field, an event site) -
   appears only after both Nominatim and Google fail to find a typed address, lets the guest enter
   a what3words code instead. The order stores the code plus the resolved coordinate; the driver's
   dispatch link opens a route to the coordinate directly, since Google Maps cannot search a
   what3words code as text.
 * The Google and what3words API keys above are entered in the backend (Einstellungen >
   Lieferservice), stored encrypted the same way as the Mollie key - config.general.php's
   $settings['googlemap_key'] / $settings['what3wordsApiKey'] still work as a fallback for an
   operator who prefers editing the file directly, but the backend value wins if both are set
 * Shaped with /impeccable shape

 * New: a "Teilen" button on the guest page (api/cancel.php), shaped with /impeccable shape - a
   guest can forward a warm, cancel-link-free summary (date, time, table, menu/drinks links,
   parking, accessibility) to people joining them, who never see the confirmation mail. Uses the
   Web Share API on mobile, falls back to copying the text to the clipboard on desktop. The
   confirmation mail gets the same text behind a "An Mitgäste weiterleiten" mailto link, since a
   mail can't run Web Share
 * New: the parking facilities and the public toilet mentioned in the confirmation mail and
   api/cancel.php now link to Google Maps by name (destination-only search links, no guessed
   coordinates), so a guest can tap through and navigate there directly

2026-09-30 == mySeat v4.5.0 == amadeushi - http://github.com/amadeushi/myseat

 * New: a "Liefert ihr zu mir?" quick delivery-zone check on the menu page (order/index.php),
   shaped with /impeccable shape - a guest can check their address before building a cart
   instead of finding out only at checkout that delivery isn't possible. Collapsed into a small
   link by default; opens a floating dropdown (address fields), locks the delivery toggle and
   switches to pickup if the address is rejected, and hands the checked address to checkout.php
   through the same "remember my details" storage it already reads
 * Guest-facing checkout page (order/checkout.php), following an /impeccable critique pass:
 * Fix: the submit button could look fully ready while name, phone, or a selected time were
   still missing - it now validates all three before enabling, matching the progress checklist
   that already tracked them
 * Fix: the custom tip amount field rejected the comma-decimal format its own placeholder asked
   for ("0,00") - a German guest could not enter a custom tip at all
 * Fix: a failed order submission's error message rendered ~600px away from the sticky submit
   button, invisible to a guest who had scrolled down to tap it - it now also appears next to
   the button and scrolls into view
 * Fix: an empty cart still showed a fully interactive, fillable address form underneath the
   "cart is empty" message, because the async server-state callback re-showed it regardless of
   cart contents
 * Fix: a rejected delivery address was told simultaneously "we don't deliver here" and "we're
   still checking" - the second message now has its own case for an address already checked and
   rejected
 * Reservation table signs (web/reservation_bon.php): the footer text "Wir freuen uns auf Sie"
   assumed the guest hadn't arrived yet, though the sign is printed and placed once they're
   already seated - changed to "Wir freuen uns, dass Sie da sind"
 * Fix: a two-line guest name on the table sign made the printed slip noticeably taller,
   overlapping the next sign on the roll - vertical spacing now tightens automatically when the
   name wraps to two lines, saving about 6mm of paper length in that case

2026-09-30 == mySeat v4.4.2 == amadeushi - http://github.com/amadeushi/myseat

 * Guest-facing food-ordering page (order/index.php), following an /impeccable critique pass:
 * Fix: the delivery/pickup toggle, category nav links, quantity/edit/remove cart buttons, and
   the search-clear button fell short of the 44x44px touch-target floor on the very first
   controls a guest touches - enlarged all of them (including a mobile media-query override
   that had undone the category-nav fix)
 * Fix: an optional "Extras" chip with a quantity stepper (e.g. Ketchup, Mayonnaise) forced its
   label to full width in a row that also needed the price and the stepper, causing one item's
   name to render on top of the next chip's price/stepper under real menu data - the chip now
   spans the full row instead of squeezing into one grid column
 * Fix: the order-note textarea was 15px, one pixel under the design system's own "16px Form
   Rule" - triggered iOS Safari's auto-zoom on focus in the flow's most-used free-text field
 * Fix: closing the product-choice dialog dropped keyboard/screen-reader focus to <body> instead
   of returning it to the button that opened it, forcing a full re-tab through the menu after
   every product interaction
 * Fix: the cart panel had no Escape-to-close, unlike the search input and the native product
   dialog - it's now dismissible with the same key as every other overlay on the page

2026-09-30 == mySeat v4.4.1 == amadeushi - http://github.com/amadeushi/myseat

 * Guest-facing cancellation page (api/cancel.php), following an /impeccable critique pass:
 * Fix: the "No, keep my reservation" button was fully translated in both languages but never
   rendered - the only control inside the cancel confirmation was the destructive one; added a
   secondary keep-it button next to it
 * Fix: the language-switcher pills, the close (X) link, and the "Back to website" link fell
   short of the 44x44px touch-target floor on a page opened almost exclusively from a phone -
   enlarged all three
 * Fix: the manual lookup form's booking-number/email fields were 15px, one pixel under the
   design system's own "16px Form Rule" - triggered iOS Safari's auto-zoom on focus; bumped to
   16px
 * Removed a redundant "Cancel reservation" jump-link that sat directly under the welcome
   message on every visit (not just cancellation visits) - it was meant as a shortcut to the
   cancel button further down, but front-loaded the page's only non-gold accent color ahead of
   the reassuring reservation details
 * Wrapped the page content in a <main> landmark for keyboard/screen-reader navigation

2026-09-30 == mySeat v4.4.0 == amadeushi - http://github.com/amadeushi/myseat

 * Guest-facing email templates (reservation, feedback, delivery order), following an
   /impeccable critique pass:
 * Fix: the feedback-request mail showed 5 pre-filled gold stars before the guest had rated
   anything, anchoring toward a positive answer despite the mail's own "honest feedback, good
   or bad" framing - removed
 * Fix: the declined-request mail shared its heading with the pending mail and still showed a
   bold "Buchungsnummer" for a table that was never booked, reading like a confirmed receipt -
   now has its own heading and a de-emphasized, booking-number-free fact box
 * Fix: an English-speaking guest saw dates in the system's day.month.year format (e.g.
   "05.10.2026", ambiguous as May 10th under US conventions) regardless of their chosen
   language - now rebuilt as "Monday, October 5, 2026" for English mails
 * Fix: four text colors (#777777, #8a8577 and the delivery mail's #888/#777) fell short of
   WCAG AA contrast on white - darkened to pass
 * Fix: the delivery/pickup order confirmation (web/classes/shop_mail.class.php) was a third,
   uncoordinated visual system - different page background, card radius and font-stack
   quoting than the reservation/feedback mails, no legal footer, and the restaurant
   notification wasn't a complete HTML document at all - brought in line with the other
   templates. Full bilingual support was not added: the delivery order flow itself
   (order/index.php, checkout.php) hardcodes German with no language switch, so a translated
   receipt would need that fixed first

2026-09-30 == mySeat v4.3.1 == amadeushi - http://github.com/amadeushi/myseat

 * Backend dashboard, two follow-up fixes reported after v4.3.0/v4.2.0 shipped:
 * Fix: the Woche/Monat/Statistik tab icons became invisible when a tab was active - .ui-ico sets
   its own text-muted color instead of inheriting, which read as gold-on-gold on the active tab's
   gold background
 * Fix: the occupancy sparkline under "Statistik" was unreadably small (20px tall, 4px-wide bars,
   an untouched leftover from the pre-redesign screen.css) - enlarged to 110px/10px bars on desktop
   and 72px/6px on narrow screens, with horizontal scroll instead of page overflow for floors with
   many time slots
 * Fix: today's date in the Monat calendar had a near-white cell background - screen.css's more
   specific "table .grey" selector (background-color: #F1F2F2) was overriding the themed ".grey"
   rule regardless of load order; added a matching dark-themed "table .grey" rule

2026-09-30 == mySeat v4.3.0 == amadeushi - http://github.com/amadeushi/myseat

 * Table plan editor (Tischplan), following an /impeccable audit:
 * Fix: moving/resizing a table was mouse/touch only - the selected table can now be moved with
   arrow keys and resized with Shift+arrow keys, matching the existing pointer-drag behavior
 * Fix: 4 destructive/consequential actions (delete table, delete area, switch online-availability
   mode, assign-with-warnings) used window.confirm() - replaced with the same inline confirmation
   pattern used for the dashboard's online-block toggle
 * Fix: several icon-only buttons (chip/closure remove, day-nav, area move) were below the 44px
   touch-target guideline - enlarged their hit areas
 * Fix: 4 undocumented border-radius values (8px, 3px, 12px, 4px) replaced with the existing
   --radius-sm/--radius-md/--radius-pill tokens
 * Fix: Unicode glyphs ('‹', '›', '←', '→', '×') used as icon buttons replaced with the same
   single-stroke SVG icon style used throughout the rest of the backend
 * Fix: the area tab's reservation count had a borderline-failing contrast ratio (~4.43:1) from an
   added opacity - removed, now uses the full text color

2026-09-30 == mySeat v4.2.0 == amadeushi - http://github.com/amadeushi/myseat

 * Backend dashboard (Startbildschirm nach dem Login), following an /impeccable critique pass:
 * Fix: the Statistics tab was styled as disabled (dimmed, "li.disabled") but was actually a fully
   working link - the richest per-timeslot view on the page looked unavailable
 * Fix: the Week/Month/Statistics tabs never showed which view was active, even though the CSS rule
   already existed and the same pattern is already used in the top navigation
 * Fix: "Online sperren" looked like an ordinary link before being clicked (the button_dark class it
   used has no effect on <a> elements) - it now has its own gold-outlined look before, danger-outlined
   after
 * Fix: blocking/unblocking online bookings used window.prompt()/window.alert() instead of the page's
   own alert system - replaced with an inline reason form and the existing .alert_error/.alert_success
   styling
 * Fix: the occupancy sparkline's numbers had no context (no time, and the metric silently switches
   between "tables free" and "seats free") - each cell now has a tooltip stating both
 * Fix: 8 hardcoded German strings around the online-block feature (including icon tooltips that never
   switched to English) now go through the translation system, in all 9 language files

2026-09-30 == mySeat v4.1.0 == amadeushi - http://github.com/amadeushi/myseat

 * Backend day view (Reservierungen), the last finding from the /impeccable critique pass:
 * Feature: the pax count in the reservation list can now be edited inline, the same click-to-edit
   pattern the table-number cell already used, instead of always requiring the full edit form
 * This builds on the SQL-injection fix already shipped separately for web/ajax/inline_edit.php
   (whitelisted column names); the pax field is validated server-side as an integer, 1-500,
   matching the bound already used for the guest-facing pax stepper

2026-09-29 == mySeat v4.0.5 == amadeushi - http://github.com/amadeushi/myseat

 * Backend day view (Reservierungen), following an /impeccable critique pass:
 * Fix: the delete-confirmation dialog's "Löschen" and "Alle Einträge löschen" buttons were
   unstyled and visually identical (a leftover .send-button class with no matching CSS anywhere) -
   the series-delete option is now styled as a clear warning, carries a plain-language consequence
   note, and stays disabled until a separate confirmation checkbox is ticked
 * Removed a dead placeholder ("This is a test.") left in the cancelled-reservations dialog markup
 * A routine status change (Angekommen, Platziert, An der Bar, Fertig, No-Show) now updates the row
   in place instead of reloading the whole page - Storniert and approving a pending request still
   reload, since those change more than the one row (visibility, footer totals, table assignment)
 * "Storniert" is now visually set apart from the routine statuses in the dropdown with a divider
   and a warning tint, instead of sitting in the list as if it were equally reversible
 * The reservation list now reads as cards up to 820px instead of only below 600px, closing a gap
   where the note/table/status column visually detached from the guest's name/time/pax at the
   tablet width staff actually use during service
 * Found but deliberately not touched: a dead but reachable endpoint (web/ajax/inline_edit.php)
   builds its SQL column name from unvalidated input - flagged as a separate security fix rather
   than folded into this design pass

2026-09-29 == mySeat v4.0.4 == amadeushi - http://github.com/amadeushi/myseat

 * Guest reservation widget (api/reserve.php), following an /impeccable critique pass:
 * Fix: the party-size "-" button could reach 0 and the booking would still go through the
   time-slot lookup with zero guests; the floor is now 1, matching the server-side check that was
   already there
 * Fix: a failed field on the contact step (Name/E-Mail/Telefon) turned solid light pink, a leftover
   from the old light admin theme that overrode the dark theme's own error styling; it now uses the
   theme's own muted red, plus a concrete message under the field instead of color alone
 * The submit button now says "Jetzt reservieren"/"Reserve now" instead of reusing the backend's
   generic "Anlegen"/"Create" label
 * The Personen/Datum fields in step 1 now have a real associated label, and every contact field
   shows a visible gold focus ring when tabbed to - both were silently unreachable for screen
   readers/keyboard users before
 * Changing the party size no longer silently drops an already-picked time slot; it's restored if
   still available, or the guest is told it's no longer free for the new group size
 * The time-slot grid is now grouped under Mittag/Nachmittag/Abend sub-headers instead of a single
   wall of ~36 identical buttons

2026-09-29 == mySeat v4.0.3 == amadeushi - http://github.com/amadeushi/myseat

 * Backend design hardening pass (DESIGN.md, .impeccable/design.json): documented the existing
   dark/gold theme and consolidated accidental value drift found while doing so, with no visual
   redesign - same look, fewer inconsistent values behind it
 * Fix: nav chevron buttons and dropdown toggles had an oversized 65px touch target on mobile
   instead of the intended 44px (missing box-sizing: border-box)
 * Fix: the reservation form's Personen-Stepper squeezed its number almost invisible on phones
   because Zeit and Personen shared one row below 820px - now one field per row on mobile
 * Fix: the table-occupancy timeline (Dashboard) shrank its labels down to an illegible ~8px on
   narrow screens - now a fixed readable size with horizontal scroll instead
 * Fix: the Statistik page's numbers table overflowed off-screen on mobile - now reflows into
   stacked cards below 820px
 * Consolidated ~50 hardcoded border-radius values into three tokens (--radius-sm/md/pill, 10px
   base), unified stray 11px/17px/20px font sizes into a six-step type scale, merged three
   independently-chosen near-duplicate amber tones into the existing gold-strong token, fixed an
   internal inconsistency in the Vormittag/Nachmittag/Abend colour markers, and normalized
   floating-shadow opacity to one value - all purely internal, no visible change intended beyond
   the mobile fixes above
 * Removed dead legacy font-family declarations (Trebuchet MS, DroidSansBold) in the guest
   widget's stylesheet, fully overridden already and unused
 * Fix: the new/edit reservation forms double-HTML-encoded the guest's name/phone/email when
   redisplayed (e.g. "O'Brien" showed up as "O&amp;#039;Brien" in the edit form)
 * Fix: the Speichern/save button on both reservation forms and the guest widget's booking
   button no longer accept a second click while the first save is still in flight
 * Fix: the day view showed a silently empty table with zero reservations instead of saying so
 * Added a maxlength to the name/phone/email fields matching the database column limits, and
   wrapped instead of overflowing an unusually long guest name in the reservation list
 * Fix: two bookings for the same last free slot (or two staff assigning the same table) at the
   same instant could both succeed, double-booking it - the capacity check and the table
   assignment now hold a short database lock for the moment they decide and write

2026-09-29 == mySeat v4.0.2 == amadeushi - http://github.com/amadeushi/myseat

 * Reservation widget (api/reserve.php): the date field now shows a small calendar icon so it reads
   as clickable, and a "Today"/"Heute" button appears next to it whenever another date is selected,
   jumping straight back to today
 * Backend date navigation (Reservierungen day view, Dashboard): the old "<<"/">>" text arrows are
   now proper round buttons with a hover/focus state, replaced with modern chevron icons instead of
   the "<<"/">>" characters, and a matching "Today" button (outside the date picker) appears next to
   them whenever another date is selected

2026-09-29 == mySeat v4.0.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: the minimum reservation lead time (v4.0.0) had no real effect - the minute rounding for
   "earliest bookable slot today" used the current time instead of the lead-adjusted time, so the
   widget kept offering the very next slot. Also fixes a related edge case where the old code could
   produce an invalid time like "15:60" across an hour boundary

2026-09-29 == mySeat v4.0.0 == amadeushi - http://github.com/amadeushi/myseat

 * Minimum lead time for online reservations: guests can no longer book a slot minutes before it
   starts. New setting in Einstellungen > Allgemein ("Mindestvorlauf für Online-Reservierungen"),
   default 15 minutes, applies only to the guest-facing widget (staff can still book any time from
   the backend). Needs a database step: `ALTER TABLE settings ADD COLUMN reservation_min_lead
   SMALLINT UNSIGNED NOT NULL DEFAULT 15;`
 * DSGVO/GDPR data minimization for reservations: a new daily cron job (web/cron/purge_reservation_data.php)
   wipes the guest-identifying fields (name, phone, email, address, city, notes, booking IP/referer) off
   reservations once their visit date is older than a configurable retention period - new setting in
   Einstellungen > Allgemein ("Aufbewahrungsfrist für Reservierungsdaten"), default 30 days. The
   reservation row itself (date, time, pax, table, status, billing figures) stays for statistics and the
   legally required bookkeeping retention (GoBD); guest feedback (tp_feedback) is explicitly excluded and
   kept. Also scrubs the guest's number from the SMS log and the organizer e-mail of a linked group order.
   Needs a database step (`ALTER TABLE settings ADD COLUMN reservation_retention_days SMALLINT UNSIGNED
   NOT NULL DEFAULT 30;`) and a new cron entry (webcron or shell, same key as the existing feedback/reminder
   crons, once a day)

2026-09-28 == mySeat v3.1.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: the new-reservation live-insert (web/ajax/reservations_new_rows.php, added in v3.1.0) called
   tp_table_cell() without including the file that defines it, which would have crashed with a fatal
   error the first time it actually had a new reservation to insert. Never hit in production; found
   and fixed the same day while investigating an unrelated, transient 502 from the hosting side

2026-09-28 == mySeat v3.1.0 == amadeushi - http://github.com/amadeushi/myseat

 * New-reservation highlighter (day view "Reservierungen" and the dashboard): a reservation for today
   less than an hour old gets a pulsing highlighted row so staff notice it needs attention, fading on
   its own an hour after it came in. While the page stays open, a background check announces genuinely
   new arrivals with a sound (the same settings panel as the kitchen monitor: choice of sound, volume,
   repeat until acknowledged) and a brief banner, and inserts a newly confirmed reservation into the
   table immediately, no click or page reload needed. A new waitlist reservation still rings the bell
   but appears in its own table on the next refresh, same as before this feature

2026-09-26 == mySeat v3.0.0 == amadeushi - http://github.com/amadeushi/myseat

 * Delivery service (new module): order page for guests at /order/ (menu by category, product dialog with sizes and
   options, cart, checkout with delivery address check against the delivery areas, time choice, pay online with
   Mollie or cash/card on delivery/pickup, tip), order status page for the guest (secret link), confirmation mails.
   Needs: web/classes/shop.class.php (tables tp_shop_*, created automatically), order/, web/disposition.php
 * Backend: "Bestellungen" (dashboard: numbers of the day, all orders, next step as a button, test orders deletable),
   Disposition (web/disposition.php: full screen, three columns new / in the kitchen / ready, accept with 20/30/45/60
   minutes, reject, hand over), Kitchen screen (web/kitchen_screen.php: for the cooks, 4 or 5 tall columns with one
   order each, no guest data, no rejecting, one button "Fertig, ausgegeben", slip on paper via web/bon.php: 72 mm kitchen
   slip and a delivery slip with guest data and the amount to collect; automatic slip for new orders optional),
   sound on both monitors (web/js/monitor_sound.js: six sounds, volume, repeat once/3/5 times/until somebody reacts), Einstellungen > Lieferservice (switches, times, minimum order value, order mail
   address, Mollie key stored encrypted, delivery areas with fee and minimum order, opening times)
 * Menu, delivery areas and opening times were taken over once from the old ordering system (Resmio public JSON);
   prices for delivery and pickup are Resmio's takeaway prices. Address check: OpenStreetMap Nominatim
   (cached) and the polygons of the delivery areas. Off by default: the shop is invisible until switched on in the settings
 * Order tracking: the status page of a delivery shows a map (OpenStreetMap tiles, Leaflet stored in order/vendor/leaflet)
   with the restaurant (address in Einstellungen > Lieferservice > Standort des Restaurants), the delivery address and, while
   the driver shares his position, the driver. The dispatch copies or sends (WhatsApp) a driver link (order/driver.php, key bound
   to the order) from the "Fertig" and "Unterwegs" cards; the driver opens it on his phone: "Losfahren und Standort teilen",
   sees address, phone and the amount to collect, "Zugestellt" ends the trip. The position is only visible while the phone
   shares it (screen on, page open) and disappears when the order is delivered. Pickup orders show where the restaurant is
 * Cart: lines with choices can be changed (dialog opens with the choices set), progress bar to the minimum order value,
   "Noch etwas dazu?" (drinks, sides, desserts), what is already in the cart is marked in the menu; checkout remembers the
   details on the device (optional), shows clock times and the amount on the button; the status page shows the estimate in
   big letters, a text per step and a note when it takes longer. Confirmation mail to the guest rewritten (time first,
   payment note, link to follow the order)
* Search on the order page ignores small typos (a letter swap, one missing/extra/wrong letter), word by word, no server round trip; a field above the categories filters the dishes already on the page by name and description
  (no server round trip), hides empty categories, shows a note when nothing matches. Esc or the × clears it
* Upsell "Noch etwas dazu?" now learns from real, finished orders (never test orders) which dishes were bought together
   with what is in the cart, and suggests those first; falls back to popular dishes, then to the previous guess by category
   name, until at least 15 real orders exist. Runs server-side (order/api.php op=upsell), no guest data leaves the order
 * Coupons ("Gutscheine", tab in the menu editor): code, percent or fixed euro amount off the goods (never fee or tip),
   optional highest discount, minimum goods value, only delivery / only pickup, valid from / until, once (one redemption in
   total), many times (limit or unlimited), once per guest (recognised by phone number or e-mail). The guest enters the
   code at the checkout (checkout.php?code=XYZ fills it from a link); the server checks it again with the order. A redemption is
   used up when the order is placed and given back when the order is cancelled or unpaid; test orders do not use it up.
   Shown on the status page, in the mail and in the dashboard
 * Menu editor (backend page "Speisekarte", needs Settings-General): create, change, move and delete categories and dishes
   (name, price, description, allergens, picture, visible, sizes/variants), and option groups ("Zubehörgruppen": rule
   "required / optional, at least / at most", options with surcharge) that are assigned to any number of dishes. The
   options of the import were converted once into shared groups (identical sets became one group). In the shop the
   required choices of a dish come first in a highlighted block, optional extras are collapsed below
   Server side: Mollie needs https and a reachable /order/mollie_webhook.php; no cron job needed
 * Table-sign printing fixed: printing the whole day's signs at once sent them as one multi-page job, so the printer
   never cut between signs ("endless roll"). Each sign now fires as its own separate print job
 * Lieferando order import (order/lieferando_import.php, web/classes/shop_lieferando.class.php): an n8n workflow
   watches a Nextcloud folder for the order receipt PDF that is printed when the order is accepted on the Lieferando
   tablet, and posts it to this endpoint (header X-Api-Key, $settings['lieferandoApiKey']). The PDF is parsed
   (needs the new vendor/ folder, Composer package smalot/pdfparser) for pickup/delivery, dishes with options and the
   guest's note, and turned into a normal order (source "lieferando") that shows on the kitchen monitor with its own
   badge; the exact delivery address is intentionally not read (only in a QR code) since delivery keeps going through
   Lieferando's own courier app. The same order code is never imported twice
 * Reservation widget: a progress bar above the three steps shows how many steps are left ("Noch 2 Schritte" / "Noch
   1 Schritt" / "Letzter Schritt"), in German and English
 * Checkout: a visible completion indicator ("Fast geschafft - noch X Angaben") shows what is still missing (address,
   time, contact, payment) before the order can be placed; below 900px width it floats above the bottom edge so it
   stays visible while filling in the form, not only once scrolled all the way down. Tip is now a percentage of the
   order (Keins/5/10/15/20 %) or a free amount ("Wunschbetrag"), no longer fixed euro steps

2026-09-26 == mySeat v2.6.0 == amadeushi - http://github.com/amadeushi/myseat

 * Guest page: a button "Zum Kalender hinzufügen" downloads the reservation as a calendar file (.ics), the same event as
   in the confirmation mail (same UID, so a second import updates it instead of duplicating it). Also for guests
   without an email address. Not offered for pending requests and past reservations
 * Calendar file (mail and page): the event's link (URL) now opens the reservation page (details, arrival info, cancelling)
   instead of the website, and the description says "Reservierungsdetails und Stornierung: <link>"; it carried a cancel
   link before, now the page behind it is more than a cancel button

2026-09-26 == mySeat v2.5.1 == amadeushi - http://github.com/amadeushi/myseat

 * The restaurant's logo (https://www.amadeus-hildesheim.de/images/logo.png, white on transparent) in the booking widget
   (as its title), on the guest page (next to the language picker), in the backend top bar and on the login page; the
   name is shown as text if the image cannot load. One helper for all (web/classes/brand.class.php);
   $settings['logoUrl'] in config.general.php can point to another image
 * Fix: a light outline around the text of buttons on the booking pages (the old admin theme's white text-shadow on every
   <button>); the cancel, offer and booking pages have no text-shadow now
 * SMS: the link is announced as "Reservierungsdetails: <short link>" (v2.5.0 said "Infos und Absage")

2026-09-26 == mySeat v2.5.0 == amadeushi - http://github.com/amadeushi/myseat

 * The guest page (api/cancel.php, the link in the SMS and the mails) now shows the whole reservation instead of
   only a cancel button: date, time, guests, booking number, the guest's note, menu buttons (food and drinks),
   how to get here (address with route link, bus with timetable, parking, accessibility), phone and email, and
   cancelling last, behind a "Reservierung stornieren" button with a confirmation step. So guests without an
   email address can read up on their visit too. Pending requests show "Deine Anfrage" without the arrival
   info and can be withdrawn; reservations in the past cannot be cancelled any more (also checked on the server)
 * The texts for the arrival info and the menu links come from one place (bm_guest_info in
   web/classes/booking_mail.class.php) for the mails and the page; the mails are unchanged, byte for byte
 * SMS: "Infos und Absage: <short link>" instead of "Absage: <short link>"
 * Fix: the language switch (EN/DE) on the guest page kept the booking number and email but dropped the signed token of
   the SMS link, so the guest fell back to the empty lookup form; it keeps the token now

2026-09-26 == mySeat v2.4.4 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: short cancel links never got an expiry. Newer YOURLS versions put a 'code' into every answer, and the
   Expiry plugin's hook for new links does nothing then. The expiry is now set with a second call
   (action=expiry, postx=none so an expired link is deleted), and "Verbindung prüfen" in Einstellungen >
   SMS-Versand asks the plugin (expiry-stats) whether the test link really has an expiry

2026-09-26 == mySeat v2.4.3 == amadeushi - http://github.com/amadeushi/myseat

 * Backend, new reservation: a confirmation by SMS also works with only a mobile number (the tick box was
   only usable with an email address before). With SMS on, the box "Bestätigung per E-Mail oder SMS senden"
   is ticked by default as soon as it is possible; unticking by hand is respected
 * Cancel link: the short link is created with the Expiry plugin (expiry=clock, age in minutes, ageMod=min) and
   the answer of YOURLS is checked; "Verbindung prüfen" in Einstellungen > SMS-Versand says whether an expiry
   was really set. No post-expiry redirect any more: an expired link is deleted by YOURLS, and the cron
   sms_flush.php asks YOURLS once an hour to prune all expired links (action=prune), so unclicked links do not pile up

2026-09-25 == mySeat v2.4.2 == amadeushi - http://github.com/amadeushi/myseat

 * Booking form: the phone number gets its country code when the guest leaves the field (017622726369 ->
   +49 176 22726369; German/Austrian mobile numbers are grouped, other numbers keep their spacing, 00 -> +).
   While SMS is on, a hint under the field says whether the number is a mobile number (SMS possible) or a
   landline (no SMS)
 * Settings > SMS-Versand: the result of "Verbindung prüfen" and "Test-SMS senden" now shows right below
   the buttons (it appeared above the form, out of sight, since the cancel-link section was added)

2026-09-25 == mySeat v2.4.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: a reservation cancelled online (link in the mail or SMS, api/cancel.php) now gets the status
   "cancelled" (CXL) like a cancellation in the backend; before it moved to the cancelled list but the
   status selector still said "confirmed"
 * Settings > SMS-Versand: the list of last errors shows the SMS text, its length and any non-ASCII
   characters, to find out quickly why the gateway refused a text

2026-09-25 == mySeat v2.4.0 == amadeushi - http://github.com/amadeushi/myseat

 * Cancel link in the SMS: the SMS carries a short link (own YOURLS with the plugin "Expiry") instead of the
   restaurant's phone number; it expires on the morning after the reservation day, with the random 8-character
   keyword nobody can guess. If YOURLS is down the SMS still goes out with the phone number. Settings:
   Einstellungen > SMS-Versand (YOURLS address, signature token stored encrypted, connection test)
 * api/cancel.php: a signed token (t=...) proves the right to cancel, so bookings entered by hand that only
   have a mobile number (or nothing) can be cancelled too; the lookup form now also takes the mobile number
   ("0151 ..." = "+49 151 ..."). The cancellation still needs the confirmation click (POST)
 * SMS for booking confirmation and day-before reminder, through the own SMS gateway (https://sms.amds.at,
   the same one the shift planner uses). OFF by default. web/classes/sms.class.php:
   - confirmation: right after a firm booking (online or in the backend) and when a pending large-party
     request is approved; the reminder: with the day-before reminder run, in addition to the mail. A guest
     with a phone number but no email address now gets the reminder by SMS too
   - only mobile numbers (Germany +49 15x/16x/17x, Austria +43 6xx); landlines are skipped; a leading 0
     means the default country +49
   - texts have up to 160 characters and use only the GSM 03.38 alphabet (the gateway sends 160 instead of 70
     characters then): umlauts and ß are fine, typographic quotes/dashes/"…" are made plain, accents outside
     the set are dropped, emoji and other characters are left out, ^ { } \ [ ~ ] | and € count twice. Long
     restaurant names are shortened first. E.g. "Amadeus: Deine Reservierung ist bestätigt! Fr 27.11. um 18:30
     Uhr, 4 Personen. Buchungsnummer VnZClq. Fragen oder Absage: 05121 69816060. Bis bald!" (147 characters);
     the reservations on the tp_mail_optout list get no SMS either
   - queue tp_sms_outbox (created automatically): the gateway takes 10 new jobs per minute and can be down
     for a moment, so an SMS that is not accepted stays queued and is retried with growing gaps and the
     same Idempotency-Key (never twice), dropped after 8 attempts or 6 hours; a wrong key (401) is not
     retried. The same SMS is never queued twice per reservation. Finished entries are deleted after 30 days
   - the booking form shows one line under the phone field ("Mit einer Mobilnummer ...") only while SMS is on
 * Settings tab "SMS-Versand" (?p=6&q=9, needs the right for general settings): switch SMS on/off, enter the
   gateway key, remove it, "Verbindung prüfen" (tests gateway and key, sends nothing), "Test-SMS senden",
   counters and the last errors. The key is stored ENCRYPTED (AES-256-GCM, secret derived from the database
   login in config.general.php, table tp_sms_settings), is never shown again (only the last 4 characters)
   and never logged; a key entered there wins over $settings['smsApiKey'] in config.general.php.
   The gateway is reachable from the hosting server (checked). To switch it on: (1) on the SMS Pi create a
   key of its own: sudo sms-project create-project myseat 100; (2) paste it in the settings tab, tick
   "SMS-Versand aktivieren", save, test with "Test-SMS senden"; (3) add a webcron job every minute:
   https://<domain>/web/cron/sms_flush.php?key=<feedbackCronKey> (retries; with &health=1 it only tests
   connection and key). Optional in config.general.php: smsBaseUrl, smsDefaultCountryCode. The privacy
   policy should mention SMS to the guest's mobile number for the reservation

2026-09-25 == mySeat v2.3.1 == amadeushi - http://github.com/amadeushi/myseat

 * Fix offer dialog in the widget: "Schließen" did nothing because the dialog sat inside the booking
   form (a form within a form is ignored, the button then acted on the booking form). It is now a
   plain button, and the dialog is moved out of the form when opened. It carries its own colors and
   fonts, since outside the widget container it lost its background and used a system font
 * Fix offer chip in the widget: the old system styles put a white text shadow on buttons, which read as
   a white outline around the title and time on the dark background. Removed for the chip

2026-09-25 == mySeat v2.3.0 == amadeushi - http://github.com/amadeushi/myseat

 * Offer times ("Angebotszeiten"): new tab in the settings (?p=6&q=8). An offer has weekdays, a time
   range (or all day), an optional date range, a title (emoji allowed, quick-pick buttons), an
   optional text (links only with http:// or https://) and an optional picture (JPG/PNG/WebP/GIF,
   up to 2 MB, stored in uploads/offers/). In the booking widget the matching time slots are
   highlighted and a chip above them shows the title and the time range; "Mehr erfahren" opens a
   dialog with text and picture. An offer can be switched off without deleting it. Table tp_offers
   (utf8mb4, created automatically), saving by web/ajax/save_offer.php. The end time of an offer
   counts as part of it (12:00 - 14:45 highlights 14:45 too). Applies to the radio-style time picker

2026-09-25 == mySeat v2.2.0 == amadeushi - http://github.com/amadeushi/myseat

 * Booking source tag: a link like https://reservierung.amds.at/api/reserve.php?outletID=1&quelle=google
   stores "google" as the source of the booking (reservation_referer), instead of the referring
   website. Only letters, digits, - and _ are kept (30 characters). Without the parameter the
   referring host is stored as before. The source is now shown in the reservation details
   ("Herkunft") and counted in the statistics. Meant for the reservation link in the Google business
   profile, newsletters, QR codes etc.

2026-09-25 == mySeat v2.1.1 == amadeushi - http://github.com/amadeushi/myseat

 * New table tp_mail_optout (created automatically): reservations listed there get neither the
   day-before reminder nor the feedback request. Used for the Resmio import: 59 upcoming bookings
   (25.09. - 30.12.2026) were imported from a Resmio CSV export, marked in reservation_referer as
   "resmio-import:<Resmio booking number> (<source>)" and in the change history as "Resmio-Import".
   Cancelled bookings and one duplicate were skipped. The reservations of the first two days
   (25.09. and 26.09.) are on the opt-out list because Resmio still mails those guests; all others
   are treated like any other reservation. To release the opt-out later:
   DELETE FROM tp_mail_optout WHERE reason LIKE 'resmio-import%'; To undo the whole import:
   delete the reservations whose reservation_referer starts with 'resmio-import:' (and their rows in
   tp_reservation_tables, res_history, tp_mail_optout)

2026-09-25 == mySeat v2.1.0 == amadeushi - http://github.com/amadeushi/myseat

 * Group pre-order: new button "Einladung erneut senden" in the reservation details sends the
   guest the same invitation once more (same links, no new group), for a lost mail. If creating a
   group finds one from an earlier attempt whose invitation never went out (for example because
   Gmail failed), mySeat sends it right away. n8n now remembers whether an invitation was sent
   (new interface action resend_invitation). Nothing to do on the server.

2026-09-25 == mySeat v2.0.0 == amadeushi - http://github.com/amadeushi/myseat

 * ACTION NEEDED: new setting $settings['groupOrderApiKey'] in config/config.general.php on the
   server. The n8n workflow "Gruppenbestellung" no longer lets anyone create groups: mySeat now
   uses its machine interface with the header X-Api-Key (n8n only keeps the key's SHA-256) and
   gets JSON back instead of a page. Without the key the block "Gruppenbestellung" reports that it
   is missing and creates nothing. The key belongs only in the server's copy of the file, not in git.
 * Group pre-order: the reservation details now show the participant link and the confidential
   organizer link the guest received. The guest's name is used for the greeting of the invitation;
   booking number and reservation id go along, so n8n never creates a second group for the same
   reservation (a retry after a lost answer links the existing group and sends no second mail).
 * Group pre-order: when a reservation with a group is moved to another date or time, the group
   moves with it; the order deadline moves by the same number of days and keeps its time of day.
   Groups created with v1.1.0 have no stored link and are not moved. tp_group_orders gets the
   columns group_token, participant_url and organizer_url automatically on first use.
 * n8n side (not part of this repo): the create form of the webhook only opens from the team's
   management link, and the invitation and the finished list for the restaurant now use the
   wording and layout of the mySeat mails; replies to the finished list go to the organizer.

2026-09-25 == mySeat v1.1.0 == amadeushi - http://github.com/amadeushi/myseat

 * Group pre-order from the reservation details: the new block "Gruppenbestellung" (right column,
   under the email) creates a group in the n8n workflow "Gruppenbestellung" for this reservation.
   The guest becomes the organizer and receives the participant link and the confidential organizer
   link by mail; the pickup time is the reservation's date and time. Available for every reservation
   with an email address, whatever the party size. When creating, staff are asked whether to set an
   order deadline (suggested: three days before at noon; must lie before the visit and in the
   future). A reservation gets only one group (table tp_group_orders, created automatically); the
   block then shows when it was created. The block is hidden for cancelled reservations and for
   visits that are already over (unless a group exists). web/ajax/group_order.php calls the webhook
   https://n8n.amds.at/webhook/gruppenbestellung; another address can be set with
   $settings['groupOrderUrl'] in config.general.php. The webhook itself is public: anyone who knows
   the address can create groups and trigger mails

2026-09-25 == mySeat v1.0.6 == amadeushi - http://github.com/amadeushi/myseat

 * SECURITY: the server had no .htaccess at all and a full .git folder (source code and history)
   was downloadable from the web root. Added .htaccess files: no directory listings and no .git
   or README.txt over the web (root); config/, plugins/, web/classes/, web/includes/ and install/
   are closed to browsers, only PHP includes them; uploads/ can no longer execute scripts; the
   root also sets X-Content-Type-Options and Referrer-Policy. The widget is unaffected (no
   X-Frame-Options, it may be embedded). To run the installer or updater again, temporarily
   remove install/.htaccess. On the server tmp_deploy/ (old deploy leftovers) is blocked too and
   can be deleted, as can the server's own .git folder (deployment is by copy, not by git)

2026-09-25 == mySeat v1.0.5 == amadeushi - http://github.com/amadeushi/myseat

 * SECURITY: web/properties.php could be opened without logging in (it granted every visitor a
   valid session and only turned people away when a non-admin was logged in). It now needs a real
   login as admin (role 1 or 2); only a fresh installation without any admin can still open it
 * SECURITY: these backend AJAX endpoints worked without any login and handed out guest data
   (name, email, phone) or changed data: activate_user, autocomplete, autocomplete_res,
   check_password, check_username, cxllist, delete, guest_detail, inline_edit, modify_entry,
   modify_plugins, process_reservation, realtime. All now answer 403 without a backend session
   (web/includes/require_login.inc.php). The guest widget (api/) and the user activation link
   (web/confirm.php) stay public on purpose
 * SECURITY: the login cookie was read with a plain unserialize() (PHP object injection risk). It
   is now read by flexibleAccess::cookie_data() in PLC/plc.class.php: no objects allowed, only the
   expected scalar fields, anything else counts as "not logged in". The cookie is now set with
   HttpOnly, SameSite=Lax and Secure (on HTTPS), is deleted with the same path on logout, and the
   session key comes from random_bytes() instead of uniqid()/rand(). Existing logins keep working
 * Backend property page (?p=6&q=5): removed the embedded Google static map (it showed a broken image,
   since Google answers 403 without an API key, and every visit contacted Google). Also fixed the
   mis-nested <p><strong> tags on that page
 * Plugin cleanup: removed the unused plugins email_send (predecessor of the booking mails) and
   debug_session, the dead second hook list web/includes/plugins.init.php and the debug_online call
   in the widget; installer/updater now only register local_email_send. The real hook list stays
   in config/plugins.init.php, now with a note where each hook fires

2026-09-24 == mySeat v1.0.4 == amadeushi - http://github.com/amadeushi/myseat

 * Booking widget: a single closed day set in the backend (day details, "Ruhetag") now shows
   "An diesem Tag haben wir geschlossen" like a weekly closing day, instead of the misleading
   "everything is booked". A day marked open there also opens a normally closed weekday for the
   time selection. Remember: the day setting applies to that one date only; recurring closing
   days belong in the outlet settings
 * Backend day details reworked: comment, extra seats/tables, passerby limit and the single-day
   "Ruhetag" are saved together with the Save button, by AJAX (web/ajax/save_maitre.php), with the
   result shown next to the button. After a successful save the panel closes and a short
   confirmation appears on the day. Before, the closed-day checkbox saved on every click and
   reloaded the page, always stored 'OFF' (so a closed day never got set) and could create
   duplicate rows. Now: one row per outlet and date, a plain comment is swapped in without
   reloading, and the page only reloads when the day list changes, i.e. closed
   day or capacity. Setting a closed day warns if reservations exist for that day. Removed
   web/ajax/modify_dayoff.php

2026-09-24 == mySeat v1.0.3 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: saving the day details in the backend (day comment, extra seats/tables, passerby limit)
   ended on a blank page and stored nothing when "extra seats" was left empty (PHP 8 TypeError in
   abs() in writeForm). An empty or non-numeric value now counts as 0

2026-09-24 == mySeat v1.0.2 == amadeushi - http://github.com/amadeushi/myseat

 * Imprint and privacy links (from $settings['imprintUrl'] / $settings['privacyUrl'], the same
   ones the mails use) now sit under every guest page: booking form, confirmation, cancel page
   and feedback page (api/legal_footer.php). Nothing is shown when a setting is empty
 * Widget notices (closed day, online reservations blocked, group too big, fully booked) reworked:
   a clear headline, a line saying what the guest can do, readable type, and buttons to mail or
   call (number from $settings['mailPhone'] or the property record). No buttons on a closed day.
   Waitlist and error texts now use the informal "du" like the rest
 * Backend day list: assigned tables show as small chips (with many tables only the first two plus
   "+N", full list in the tooltip) instead of one long line that pushed status and buttons out of
   the row. The hint boxes above the list (day comment such as "keine Passanten einbuchen",
   online block, events) share one layout; the passerby warning is one compact box listing all
   times instead of one bright yellow line per time slot

2026-09-24 == mySeat v1.0.1 == amadeushi - http://github.com/amadeushi/myseat

 * Backend search finds partial matches anywhere in the name, booking number, phone number or
   email (e.g. "wald" finds "Anja Finsterwalder"). Several words all have to match, in any
   order ("finster anja"). Before, it only matched the beginning of the name

2026-09-24 == mySeat v1.0.0 == amadeushi - http://github.com/amadeushi/myseat

 * First release under the new versioning scheme (see VERSIONING above). Content: everything up to
   and including v0.2204. Server actions since the old counter's last big steps: the two webcron
   jobs (feedback requests, day-before reminders, same key $settings['feedbackCronKey'])

2026-09-24 == mySeat v0.2204 == amadeushi - http://github.com/amadeushi/myseat

 * Backend datepicker: the "Heute" button now always opens the real current day (it used to jump to
   the selected date because of gotoCurrent); the date comes from the device clock

2026-09-24 == mySeat v0.2203 == amadeushi - http://github.com/amadeushi/myseat

 * The notification mail to the restaurant is now a proper HTML mail (plain-text fallback kept):
   badge "Neue Reservierung" or "Entscheidung nötig", date/time/guests at a glance, guest contact
   as tap-to-call and tap-to-mail links, the guest's note highlighted, and Reply-To set to the guest
   so a reply goes straight to them
 * For a large-party request the mail carries the button "Anfrage ansehen & entscheiden". It opens
   api/request.php, a signed page (HMAC token, no login needed) that shows the request and offers
   Bestätigen / Ablehnen; the decision is a POST, so mail scanners that open links cannot trigger
   it, and the guest gets the matching mail. Every mail also links to the day in the backend
 * Guest mails reordered by importance: reservation details and the cancel link first, then the
   food and drinks menus as two buttons (drinks now https://amds.at/drinks), the arrival info last
   and more compact, with a link to the Hildesheim bus timetable (Fahrplanauskunft)
 * Approve/decline logic and the guest decision mail moved from web/ajax/modify_status.php into
   web/classes/approval.class.php, shared with the new page

2026-09-24 == mySeat v0.2202 == amadeushi - http://github.com/amadeushi/myseat

 * Guest mails rewritten in a warmer, more personal tone, signed "Hamun vom Amadeus-Team"
   (optional $settings['mailSignName'] in config.general.php). The table confirmation now carries
   a "So kommst du gut an" block: bus, parking, accessibility (ramp on request) and links to the
   food and drinks menus. New mail variant "approved" for a request that staff confirmed
   ("Gute Nachrichten ..."); request received and decline mails reworded (decline offers to find
   another date). Feedback request and staff reply mails invite honest criticism instead of just
   praise
 * New "see you tomorrow" reminder mail (arrival, parking, menus) the day before a reservation, sent
   between 10:00 and 20:00, never twice (table tp_reminders, created automatically). Skips cancelled,
   no-show, waitlisted and undecided/declined requests, and bookings made less than 18 hours
   earlier. Needs a second webcron job, same key as the feedback cron, every 30-60 minutes:
   web/cron/send_reminders.php?key=<feedbackCronKey>
 * Feedback form: after 4-5 stars TripAdvisor is offered first (filled button), Google second;
   after 1-3 stars the guest gets a direct "write to us" mail link instead of a review push
 * Reservation requests for large parties (outlet setting "approval_pax_threshold", 0 = off):
   requests show up in the normal list as "Unbestätigt"; picking "Bestätigt" approves (confirmation
   mail, table assignment), picking "Storniert" declines (decline mail) and can be undone from the
   cancelled list. "Storniert" is now stored as status CXL for every cancelled or deleted
   reservation, so the cancelled list no longer shows a stale "Bestätigt"
 * Public reviews page paginated (50 per page), average always over all reviews; the site root and
   /web/ redirect to the guest booking form (outlet 1) instead of the backend login
 * Cormorant Garamond and Raleway are self-hosted in web/fonts/ - no request to Google servers
 * modify_status.php now checks login and the Reservation-Edit right

2026-09-23 == mySeat v0.2201 == amadeushi - http://github.com/amadeushi/myseat

 * New guest feedback/review feature: 24-96h after a reservation took place (not cancelled or a
   no-show) and only when a guest email is on file, a webcron-triggered mail asks the guest to
   rate Speisen & Getränke and Service (1-5 stars each, overall computed as their rounded average).
   A rating of 4 or 5 stars asks the guest to also leave a public review on Google or TripAdvisor
   (links configured per outlet); lower ratings stay in-house. The guest form also asks for
   explicit consent to display the review publicly - without that consent staff cannot publish it,
   enforced at the database level, not just in the UI
 * New backend "Feedback" tab (Page-Feedback capability): date-range filter, average rating with a
   1-5 star distribution chart, per-category averages, and a list of individual reviews where staff
   can reply (the reply is emailed to the guest) and, only once the guest has consented, mark a
   review as publicly visible
 * New public reviews page (api/reviews.php) and an embeddable widget (api/reviews_widget.php, for
   dropping into the restaurant's own website via an iframe) that list every review that both the
   guest (consent) and the restaurant (publish toggle) agreed to show, including the restaurant's
   reply
 * New outlet settings fields for the Google Places and TripAdvisor review page URLs used above
 * Needs a webcron job (this host has no shell crontab) hitting
   web/cron/send_feedback_requests.php?key=<see file> every 30-60 minutes for requests to actually
   go out
 * No manual database update needed - the new tp_feedback table and the outlets/reservations
   columns it depends on are created/migrated automatically on first use
 * Existing resmio guest feedback (1718 historical reviews, 2019-2026) imported into the new
   tp_feedback table and published on the new public reviews page/widget; no guest name or email
   is available from that source, so these show as "Verifizierter Gast" and cannot receive a
   mailed staff reply

2026-09-23 == mySeat v0.2200 == amadeushi - http://github.com/amadeushi/myseat

 * The guest booking form (api/reserve.php) now actually detects a non-German browser and shows
   the English form by default - the existing code compared the browser's whole raw
   Accept-Language header (e.g. "en-US,en;q=0.9,de;q=0.8") against the literal string "en", which
   a real browser's header is never equal to, so the auto-detection never fired in practice. It
   now reads only the first, highest-priority language subtag and falls back to English for any
   browser language other than German (the form only has these two)
 * Fix: once the language was set for the session, a later step of the same booking (choosing a
   table, entering the name) could still send the confirmation mail in German regardless, because
   the "email_type" field the guest mail's language is based on was taken from a request-local
   variable that resets to the German default on every request instead of the session's own,
   already-decided language

2026-09-23 == mySeat v0.2199 == amadeushi - http://github.com/amadeushi/myseat

 * Booking mails (web/classes/booking_mail.class.php, plugins/local_email_send.plugin.php): the
   guest confirmation now comes with a calendar invite (.ics) attached - date, time (using the
   outlet's average stay as the end time), location (property address) and, in the description,
   the booking number, the one-click cancel link and the restaurant's website. Works for both the
   native mail() path (multipart/mixed around the existing plain/HTML alternative) and the
   PHPMailer/SMTP path (AddStringAttachment). The restaurant's own notification mail is unchanged

2026-09-23 == mySeat v0.2198 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: the "+Neu" tab (day view) had a glowing box-shadow ring around it, meant to call attention
   to it as the primary action; but the tab strip's tabs sit flush against each other with shared
   borders, so the ring visibly bled onto the two neighbouring tabs instead of framing "+Neu" on
   its own - it does not look like a highlight there, it looks broken. The ring is gone, the gold
   fill and bold weight already make it stand out on their own

2026-09-23 == mySeat v0.2197 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: the staff-member field next to Save (added in v0.2196) had two problems - on desktop
   "justify-content: space-between" stretched it away from the button, leaving a wide empty gap
   between them; on the phone it was pulled into the same sticky bottom bar as the Save button,
   so a much taller block stayed permanently pinned over the bottom of the screen while scrolling
   through the rest of the form (name, phone, notes, tables), hiding content behind it. The field
   now sits directly next to Save on desktop with no gap, and on the phone only the Save button
   itself is sticky - the staff field is a normal block right above it, scrolling with the rest of
   the form

2026-09-23 == mySeat v0.2196 == amadeushi - http://github.com/amadeushi/myseat

 * The staff member field moves once more: not next to date/time/guests but right next to the Save
   button - naming who is entering the reservation is the last thing you do before saving it, not
   something that belongs with the booking's own facts at the top of the form

2026-09-23 == mySeat v0.2195 == amadeushi - http://github.com/amadeushi/myseat

 * The staff member field (who took the booking) moves out of the collapsed "Details" section into
   the main part of the reservation form (new and edit), next to date/time/guests - no need to open
   Details to see or set it
 * Fix: the recurring-reservation row ("Serienreservierung") - "Wiederholen bis" - had an 18px-tall
   Bootstrap-era label box (a leftover from before the dark redesign) that squeezed its own text
   onto two lines and, on the phone, an unused empty element sitting in the middle of the row;
   the label is now a proper pill matching the rest of the form, the dead element is gone, and the
   whole row gets the full width of the Details grid instead of sharing half of it with the
   checkbox above it

2026-09-23 == mySeat v0.2194 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: the outlet (and reservation) detail/edit pages - Objekt/Name/Kuechenrichtung/Beschreibung
   next to Saison/Ruhetag/Oeffnungszeit/Pause - are a fixed 47%+47% two-column layout with a
   450px-wide input for the online booking links. On the phone the two floated columns did not fit
   side by side, so the right column visually climbed up next to the long description text on the
   left instead of following underneath it, and the page overflowed sideways on top of that. Both
   columns now stack full-width, one after another, on a narrow screen

2026-09-23 == mySeat v0.2193 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: the reservation-list "screen scroll" rule from v0.2190 unintentionally un-hid a print-only
   table (blank manual-entry lines at the bottom of the day view) on the phone - excluded it
 * Fix: the reservation cards opened with an empty box before the first card (the list's own empty
   spacer row, invisible as a table row, was rendered as an empty card)
 * Fix: the "recent reservations" card had its own fixed 450px desktop width instead of following
   the width of the other cards, sticking out on a narrow screen
 * The tab row (Reservierungen/+Neu/Storniert, Outlet/Benutzer/..., Erdgeschoss/Obergeschoss...) is
   a strip of flush, flat-bottomed tabs on desktop, made to visually merge into the box it opens
   right underneath; once wrapped onto several lines on the phone that illusion looked like
   floating, clipped rectangles instead. It is now a row of separate rounded pill buttons on the
   phone, the same pattern already used for the table-plan's own area tabs

2026-09-23 == mySeat v0.2192 == amadeushi - http://github.com/amadeushi/myseat

 * Reservation list on the phone (dashboard and the day view) now reads as a stack of cards
   instead of a 9-column table that needed sideways scrolling to reach the status dropdown or the
   edit/delete icons. Each reservation becomes one self-contained card: time + party size, guest
   name, table, status, who booked it and the actions - in the table's own row order, so the
   reading order for screen readers matches what is shown. The shift colour code (morning /
   afternoon / evening) that already marks each row becomes the card's left edge accent, the same
   colour language the table-plan reservation cards already use
 * The settings/dashboard tab row (Outlet/Benutzer/..., Erdgeschoss/Obergeschoss/...) now wraps via
   flexbox instead of relying on floats plus a manual clearfix, so it cannot start overlapping
   again just because a page happens to omit the clearfix

2026-09-22 == mySeat v0.2191 == amadeushi - http://github.com/amadeushi/myseat

 * Fix: on the phone, a card's header (date navigation, page title) had a fixed 30px height with
   floated children (desktop layout); past a certain content width the floated buttons ("Online
   sperren"/"Zurueck" on the dashboard, "Aktiv"/"InAktiv"/"Anlegen"/"Zurueck" in the settings, ...)
   spilled out past that 30px box and overlapped the date field or the table underneath. The header
   is now an auto-height row on the phone, and its action buttons always get their own full-width
   row below the title/date-nav instead of trying to share a line with it

2026-09-22 == mySeat v0.2190 == amadeushi - http://github.com/amadeushi/myseat

 * Backend responsive on the phone: a table wider than the screen (reservation lists, weekly
   occupancy, outlet list, statistics numbers, ...) now scrolls inside itself instead of dragging
   the whole page sideways, so status dropdowns and the edit/delete icons at its right edge stay
   reachable without first scrolling the page back and forth to find them
 * Bigger tap targets on the phone: nav links, the Outlet dropdown, the settings tabs, the
   edit/delete icons in a reservation row and the status dropdown all get a larger tappable area
   (the icons themselves keep their size)
 * Form fields (including the status dropdown) are 16px on the phone so iOS no longer zooms the
   whole page in when a field gets focus
 * The guest-search field gets an aria-label in addition to its title, for screen readers

2026-09-22 == mySeat v0.2189 == amadeushi - http://github.com/amadeushi/myseat

 * Backend login (PLC/index.php) rebuilt as a responsive page in the dark/gold look: a centred card
   that fits phones (16px inputs, no zoom on iOS, safe-area aware) up to desktop, proper labels,
   autocomplete hints for password managers, visible focus, DE/EN switch (?lang=de|en, default = browser
   language, German otherwise)
 * New welcome text ("Willkommen zurück - Melde dich an, um deine Reservierungen zu verwalten." /
   "Welcome back - Sign in to manage your reservations."), all messages (wrong login with the attempts
   left, blocked, password changed) are German or English instead of English only
 * Fix: the entered user name was written into the form unescaped (XSS); it is escaped now

2026-09-22 == mySeat v0.2188 == amadeushi - http://github.com/amadeushi/myseat

 * Reservation lists (dashboard, day view): the guest type (Hausgast / Passant / Walk-in) is no longer
   shown, and a missing salutation prints nothing instead of "--"
 * The table column no longer breaks "Tisch 128" into two lines: it is as wide as its content (and
   never narrower than 150px), the fixed 20% / 30% widths of the name and note columns are gone so the
   table fits the page and every entry stays on one line

2026-09-21 == mySeat v0.2187 == amadeushi - http://github.com/amadeushi/myseat

 * Table plan: a floor that is deep rather than wide is shown zoomed onto its tables (bounding box
   of the tables plus margin, at most 1.2 screens tall and 1.4x) instead of the fixed 1200x700
   canvas, so the tables get bigger on screen. Editing and closed floors still show the whole canvas
 * Table labels no longer wrap: the name stays on one line and name, seats and the occupancy line
   scale with the size of the table (CSS container units), so small tables with a booking stay legible

2026-09-21 == mySeat v0.2186 == amadeushi - http://github.com/amadeushi/myseat

 * Booking mails rewritten (web/classes/booking_mail.class.php, used by the active plugin
   local_email_send): friendly "du" text in German and English (English when the guest used the
   English form), subject with weekday, date and time, a clear reservation box (date, time, guests,
   booking number, the guest's note), one-click cancel link, contact line, a real sign-off. No images
   (no logo, dividers or background images) and no attachments (the old code tried to attach
   /data/*.pdf menus that do not exist). The notification mail for the restaurant has a useful
   subject ("Neue Reservierung: name, guests, date, time") and readable lines
 * Legal footer of the mail from config/config.general.php: $settings['mailLegal'] (imprint lines),
   ['imprintUrl'], ['privacyUrl'], ['mailPhone']; empty = property data of the system. Filled for
   Amadeus from https://www.amadeus-hildesheim.de/impressum.html
 * Technical: the text part contained HTML (<br />, &auml;) - now proper plain text; subject and
   sender name are RFC 2047 encoded (umlauts in the subject were sent raw), both parts are UTF-8
   base64; values of the forms are cleaned of SQL/HTML escaping (backslashes, \n, entities); a mail
   error can no longer break a booking; the salutation by title ("Sehr geehrter Herr ...") is gone
   in the mail

2026-09-21 == mySeat v0.2185 == amadeushi - http://github.com/amadeushi/myseat

 * Online booking form: the title ("Anrede") is no longer asked. The confirmation mails (both
   mail plugins) greet with "Guten Tag <name>" / "Hello <name>" when there is no title; before,
   every guest without a title got "Sehr geehrter Herr ...". Existing titles still work
 * Online booking form: the arrow icon behind the consent text is gone. The consent text links to
   the terms / privacy page of the restaurant when $settings['termsLink'] is set in
   config/config.general.php (full https address, opens in a new tab); without it the text has no
   link. Before, the link was hard-coded to the terms of the original mySeat project
   (myseat.us/terms.htm)

2026-09-21 == mySeat v0.2184 == amadeushi - http://github.com/amadeushi/myseat

 * New reservation form (backend) redesigned and simplified: date, time, guests, name, phone,
   email, note and a table picker on one page; everything else sits under "Details" (advertising
   consent, staff member - prefilled with the logged in user -, recurring booking). The title
   ("Anrede") is no longer asked. Email: the confirmation mail is an opt-in checkbox ("Bestätigung
   per E-Mail senden", off by default, only active with a valid address); there is no choice of
   language any more, the mail goes out in the local language (German). The address is checked
   in the browser and on the server. Guest type (house guest / passer-by / walk-in) is no longer asked (stored
   as PASS, like the online form). The old fields address, postcode/city, discount ("GdH"),
   parking, paid and paid by are gone from the new and the edit form; their data in old
   reservations is kept and shown in the detail view only when a reservation has values there
 * Phone: "Telefon/Zimmer" is now "Telefon" and is checked (digits, + ( ) - / . and spaces,
   6 - 15 digits) in the browser and again on the server; empty is allowed
 * Table picker: chips of the tables of the table plan for the chosen day and time, with
   seats, area filter, "available / all", closed areas and taken tables marked; several tables
   per reservation; tables that fit the group are outlined, the automatic suggestion is dashed;
   the message under the chips warns about too few seats or a taken table (a manual choice may
   overrule it, like in the table plan). Without a choice a new reservation is placed
   automatically. The edit form has the same picker with the current tables preselected;
   removing all tables there clears the assignment. For a recurring booking only the first day
   gets the chosen tables, the others are placed automatically
 * Responsive: the form is a grid that goes to one column on phones with a fixed save bar, and
   the backend top bar and page container follow the window width below 940px
 * Security: ajax/process_reservation.php only writes known reservation columns (form field
   names were used as column names before); tp.php lets the "new reservation" right read the
   table list (action free_tables)

2026-09-21 == mySeat v0.2183 == amadeushi - http://github.com/amadeushi/myseat

 * Table plan, linking tables: the "Verbinden" mode of the editor now works as a chain - click
   the tables in the order they stand (131, 132, 133, 134, 135): every click links the table to
   the one before and continues from there (before, the first table stayed the starting point,
   so this created a star around it, not a chain). Linking again removes the link, a click on the
   current starting table ends the chain
 * Automatic assignment: groups of up to 6 linked tables (was 4, so 5 chained tables of 4 could
   not seat 20 guests). The search lists every connected group exactly once (it repeated the
   same combinations before and could stop at its limit with larger groups); a chain counts as
   connected in any direction. Least waste first, then fewest tables

2026-09-21 == mySeat v0.2182 == amadeushi - http://github.com/amadeushi/myseat

 * Reservation status dropdown (dashboard and day view): each status has a vector icon and its
   own colour, in the closed field and in the list, with a tick at the current status:
   Bestätigt (calendar, blue), Angekommen (pin, green), Platziert (seated guest, purple),
   An der Bar (glass, amber), Fertig (check, grey), No-Show (dashed guest, slate). The texts
   were "NYA / Angekommen / Platziert / an Bar / Gegangen / No Show" (German) and are changed in
   the language files (de and en); the stored values (NYA, ARR, STD, PKD, DEP, NSW) and the
   change handler are untouched. Browsers with customizable selects (Chrome 135+) show the
   icons and colours in the list, other browsers show the coloured texts in their native list

2026-09-21 == mySeat v0.2181 == amadeushi - http://github.com/amadeushi/myseat

 * Table plan: occupied tables are highlighted for the whole day. Gold fill = one reservation,
   gold with a double ring and "2x" badge = several reservations one after another, red with a
   warning badge = overlap (double booking within the stay). Every table with reservations shows
   a strip over the opening hours with one bar per reservation (red where they overlap; times
   outside the opening hours stay visible at the edge), the tooltip lists all reservations of
   the table. Small tables show one compact line (the times when there are several). A legend
   sits above the plan. The selected-reservation view (fits / too small / taken) works together
   with the strips. The day data of tp.php now carries the opening hours

2026-09-21 == mySeat v0.2180 == amadeushi - http://github.com/amadeushi/myseat

 * Shift limits: noon shift 12:00 - 16:00 (sun), from 16:00 evening shift (moon); config values
   $daylight_noon = '12:00' and $daylight_evening = '16:00' in config/config.general.php (were
   14:00 / 18:00 - please adjust the file of your installation). Times after midnight of an
   outlet that closes after midnight count as evening (a 00:00 reservation was counted as
   noon before), exactly 18:00 was counted differently in the week view and in the list.
   The week view sums are computed with one rule (daytimeKind() / daytimeSums())
 * The colour marker at the start of a reservation row is distinguishable now: noon bright
   gold, evening dark bronze (another rule overrode both with the same colour)
 * All remaining pixel icons of the backend are vector icons (uiIcon() in
   web/classes/business.class.php): table, edit, delete, recurring, allow, notices (info,
   warning, error, success, special event), logout, user, dashboard view switch, mail
   (advertise yes/no), outlet help "i", plugins play/pause, user enable/disable, list arrows.
   They follow the theme colours (gold on hover, red for delete) and are sharp at any size.
   Not changed: the login-adjacent pages confirm.php and register/success.inc.php

2026-09-21 == mySeat v0.2179 == amadeushi - http://github.com/amadeushi/myseat

 * Dashboard week view: the sun / moon symbols in front of the noon and evening numbers were
   10px raster images (blurry, white, out of proportion); now crisp vector icons in the gold of
   the theme, aligned with the numbers (daytimeIcon() in web/classes/business.class.php)
 * Reservation list: the clock symbol next to the guest name (booking older than "old days")
   is a vector icon too, muted grey with the tooltip kept

2026-09-21 == mySeat v0.2178 == amadeushi - http://github.com/amadeushi/myseat

 * Online booking form in English: the texts that were hard-coded in German are translated
   (subtitle, opening hours block with weekday names, "Closed", step titles, Next/Back, "please
   select a time", the notices for closed days / online block / large groups / no tables left,
   the whole confirmation, waiting-list and error page). They come from bt() in
   api/business.class.php (German and English; other languages fall back to English, like
   cancel.php). Emails and the cancel page were already bilingual

2026-09-21 == mySeat v0.2177 == amadeushi - http://github.com/amadeushi/myseat

 * Backend: the "Änderungen" history dropdown in the reservation detail was a white box (legacy
   .option / .option_xl widgets = white background image with an invisible select on top, black
   text); now a dark field with a gold arrow
 * Backend: dropdown lists are drawn by the page in browsers with customizable selects
   (appearance: base-select, e.g. Chrome 135+): dark list, gold highlight for the current
   choice, gold arrow - the native macOS list stayed white despite color-scheme: dark. Other
   browsers keep the native list

2026-09-21 == mySeat v0.2176 == amadeushi - http://github.com/amadeushi/myseat

 * Reservation lists (day view, dashboard, short view): the "table" column now shows the tables
   assigned in the table plan (e.g. "Tisch 4 + Tisch 5", link to the plan of the day). It used
   to show only the old free text field, so plan assignments were invisible there. Without an
   assignment the free text stays as before and can still be edited inline

2026-09-21 == mySeat v0.2175 == amadeushi - http://github.com/amadeushi/myseat

 * Datepicker (online form on mobile and backend): the cell of today and the hovered cell had a
   light grey background from the old jQuery UI styles - white frame / light on light text;
   now transparent like the other days
 * Backend: the open list of a dropdown (time, title, type ... in the edit form) was drawn in
   the browser's light style; the dark theme now declares color-scheme: dark

2026-09-21 == mySeat v0.2174 == amadeushi - http://github.com/amadeushi/myseat

 * Online availability by table plan (switch in the plan editor, box "Einstellung": "Online-
   Verfügbarkeit: Nach Zählung (bisher) / Nach Tischplan"; default stays the old counter logic).
   With "Nach Tischplan" a time slot is bookable when the party finds free tables: the smallest
   free table that is big enough, otherwise up to four tables marked as linkable, outside closed
   areas, respecting the average stay. Reservations without a table are placed on tables in
   memory first so they block their tables. Full slots are greyed out in the form; a booking
   for a full slot goes to the waiting list, as before. An explicit passer-by limit of the day
   still applies; the seat/table limits of the outlet do not. Falls back to the counter logic
   when there are no tables or on any error. The backend day view keeps its own counters
 * "Online-Vorschau (Tischplan)" in the day view shows, for a party size, which slots the table
   plan would offer (or why the day is not bookable: closed weekday, day off, online block),
   so the switch can be tried in parallel before it is turned on
 * Times after midnight (e.g. open 14:30 - 00:00) are treated as belonging to the same evening
   when checking overlaps at a table

2026-09-21 == mySeat v0.2173 == amadeushi - http://github.com/amadeushi/myseat

 * Block online bookings for a single day (closed party, sold out): button "Online sperren" in
   the dashboard header for the selected day, and "online sperren" / "freigeben" per day in the
   week view, with an optional internal reason. The public form shows "online reservations are
   not possible on this day, contact us", greys the day out in the datepicker, and the booking
   is also refused server-side. Staff can still enter reservations in the backend - unlike the
   existing "day off" of the daily settings, which closes the day completely. A notice is shown
   in the dashboard and day view. New table online_blocks (created automatically)
 * Security: ajax/modify_dayoff.php (day off checkbox) now requires a logged in user with the
   Daily-Outlet-Edit right; it could be called without login before

2026-09-21 == mySeat v0.2172 == amadeushi - http://github.com/amadeushi/myseat

 * Table plan: day view with the reservations of a date (date navigation, "occupancy at time"
   filter). Assign a reservation to one or more tables by clicking tables or dragging the
   reservation card onto a table; a table can be given to several reservations at different
   times. Conflicts (capacity too small, table taken within the average stay of the outlet)
   are shown and can be overridden after a confirmation; closed areas can not be used.
   Cancelled, waiting-list, departed and no-show reservations are ignored
 * Automatic assignment (best fit: smallest free table that is big enough, otherwise tables
   that were marked as linkable, up to four): button for the whole day, per reservation, and
   for every new booking (online form and backend form; setting "automatically assign new
   reservations" in the plan editor, on by default). The hook can never break a booking.
   Parties that fit nowhere stay unassigned and are marked in the list
 * Area closures ("Sperrzeiten"): an area can be closed for a date range, open ended, and
   optionally repeating every year (e.g. terrace 30.09. - 01.03.) without deleting it. Closed
   areas are marked on the tab and skipped by the automatic assignment
 * New table tp_area_closures (created automatically). Online availability still uses the
   old counter logic; switching it to table capacity is planned for a later version

2026-09-21 == mySeat v0.2171 == amadeushi - http://github.com/amadeushi/myseat

 * New backend page "Tischplan" (main_page.php?p=7), first step towards table based capacity:
   administrators (Page-System) draw the floor plan of the outlet - add tables, drag them on a
   10px grid, resize, rotate (0/45/90/135 degrees), round or rectangular, seats per table, and mark
   which tables may be pushed together for larger parties. Reservation staff can view it
 * An outlet has several areas (floors, terrace, ...), each with its own plan shown as a tab; areas
   can be added, renamed, reordered and deleted (only when empty), tables can be moved between
   areas, and tables can only be linked inside one area
 * Storage in own tables tp_areas, tp_tables, tp_table_links, tp_reservation_tables, tp_settings (InnoDB,
   created automatically); JSON endpoint web/ajax/tp.php with session, CSRF token and role checks
   and prepared statements. Nothing changes for bookings yet - the existing counter based
   availability stays active (assignment of reservations to tables follows in later versions)

2026-09-21 == mySeat v0.2170 == amadeushi - http://github.com/amadeushi/myseat

 * Online booking form: the datepicker showed "&laquo;" / "&raquo;" as text (jQuery UI 1.13 no
   longer renders HTML in the arrow labels) and was transparent - its theme variables were only
   defined inside .booking-shell, but the calendar is appended to <body>; they are now defined on
   the calendar itself, which also lifts it above the time slots

2026-09-21 == mySeat v0.2169 == amadeushi - http://github.com/amadeushi/myseat

 * Backend (web/) runs on jQuery 3.7.1, jQuery UI 1.13.3 and jquery-validate 1.19.5 (was
   jQuery 1.4.4 / UI 1.8.10 / validate 1.7). The new scripts live in web/js/v3/; footer.html.php
   loads them by default. The old stack is still in web/js/ and can be loaded per browser tab
   with ?jq3=0 (?jq3=1 switches back) - it will be removed in a later version
 * plugins.js for jQuery 3: jQuery.browser and jQuery.support.opacity are re-created (needed by
   the bundled WYSIWYG editor and Fancybox 1.3), .live() -> delegated .on(), .unload() and
   .size() replaced; custom.js uses .prop() for checkboxes
 * Datepicker arrows use the real characters (jQuery UI 1.13 no longer renders HTML there);
   autocomplete/menu styling follows the new jQuery UI markup
 * Fixed: the day view crashed with a PHP 8 fatal error (getAvailability, no average duration)
   whenever the outlet data was not loaded yet, e.g. right after a fresh login
 * Note: the WYSIWYG description editor of the outlet form could not be inspected automatically
   during the upgrade - please check it once in the browser (outlet edit page)

2026-09-21 == mySeat v0.2168 == amadeushi - http://github.com/amadeushi/myseat

 * Online booking form (api/reserve.php) runs on jQuery 3.7.1 and jQuery UI 1.13.3 (was
   jQuery 1.4.4 / UI 1.7.3, both with known vulnerabilities); event handlers use .on(),
   form validation submits the form natively, the easing plugin is replaced by the one
   built into jQuery UI. The old api/js libraries were removed.

2026-09-21 == mySeat v0.2167 == amadeushi - http://github.com/amadeushi/myseat

 * Backend: editing a reservation works again - the detail page was cut off by a PHP 8
   fatal error (unquoted $_SESSION key in reservation_form.inc.php)
 * Backend: fixed a regression of the dark theme - preloadCssImages() threw a SecurityError
   because of the Google Fonts stylesheet and stopped all page scripts after it (edit button,
   datepicker, realtime updates); the call is now guarded
 * Backend: "+ Neu" tab highlighted as the primary action of the reservation view; the
   "Amadeus" brand link opens the reservation view
 * Backend: table row hover via CSS class (search results no longer turn white), dark
   autocomplete highlight, invalid fields get a red edge instead of a pink background,
   readable guest card (h5/h6), dashboard rows with larger type and a slim time-of-day marker

2026-09-20 == mySeat v0.2166 == amadeushi - http://github.com/amadeushi/myseat

 * One-click cancel link: api/cancel.php?nr=<booking number>&email=<address>
   opens a confirmation page and cancels only after an explicit click; works without a
   session, German/English, themed. Link added to the confirmation page and the emails
   (local_email_send and email_send plugins); manual lookup form as fallback
 * Cancel history entry is written with the correct reservation id, debug output removed
 * Security: processBooking() no longer takes column names from POST (field whitelist,
   plain INSERT - reservation_id can no longer overwrite other bookings); server-side
   checks for name, email, party size (max_menu) and time format; selectedDate, pax and
   outlet id validated at the public entry points; referer escaped in the form
 * Backend (web/): dark/gold theme in web/css/theme-dark.css (screen only, print stays
   light), brand name instead of the logo image, larger centred occupancy bar that scales
   down to a half-width / portrait window, dark modal windows (CXL list, details, confirmations)

2026-09-20 == mySeat v0.2165 == amadeushi - http://github.com/amadeushi/myseat

 * Booking confirmation page redesigned (dark/gold card) with confirmed / waitlist / error
   states; waitlist bookings were shown as an error before
 * Last-booking cutoff: $settings['lastBookingMinutes'] (default 60) hides late time slots,
   also for closing times after midnight, and is enforced server-side
 * Info boxes (.alert_info) in the booking form follow the dark/gold theme
 * style.css is cache-busted with the file time so deployments reach visitors immediately

2026-09-18 == mySeat v0.2164 == amadeushi - http://github.com/amadeushi/myseat

 * Mobile booking form: no nested cards, 3-column time grid, "Online-Reservierung" subtitle,
   centred headings
 * Party size is free text from 1 guest; groups above max_menu and fully booked or closed
   days show a "contact us" message with the property email (closed weekdays now also
   enforced server-side)
 * Date field shows "Today"/"Heute" for the current day; EN/DE picker instead of text links;
   correct active language; fonts from amadeus-hildesheim.de (Cormorant Garamond, Raleway)
 * Wizard keeps its step and all entered data when the language is switched
 * property id is set when entering with ?outletID=

2026-09-18 == mySeat v0.2163 == amadeushi - http://github.com/amadeushi/myseat

 * Public reservation form (api/reserve.php) redesigned in a dark/gold two-column layout
   with sidebar (back link, weekly opening hours, address, contact)
 * Three-step wizard: date/time/guests, notes, contact details with live summary
 * Guest count updates the time slots via AJAX (api/ajax_timeslots.php) without reload;
   time-slot fragment shared in api/timeslot_fragment.inc.php
 * Time slots as clickable pills in a scrollable grid; the last slot of the day (e.g. 00:00)
   is no longer dropped

2026-09-18 == mySeat v0.2162 == amadeushi - http://github.com/amadeushi/myseat

 * Day-specific opening hours work when only the opening or only the closing time is set
 * Midnight (00:00) can be used as a day-specific closing time
 * Confirmation page after booking no longer stays blank (wrong PHPMailer path in
   local_email_send plugin)
 * "Entry added" message no longer reappears on every outlet page view
 * Datepicker language script no longer returns a 500 (wrong session key)

2026-09-18 == mySeat v0.2161 == amadeushi - http://github.com/amadeushi/myseat

 * PHP 8 compatibility: mysql_* functions provided on top of mysqli
   (web/classes/mysql_compat.php), each() and PHP4 constructors replaced,
   get_magic_quotes_gpc() shim, parse errors fixed, deprecations cleared
 * Strict SQL mode (MySQL 5.7+ / MariaDB 10.2+): missing NOT NULL columns added to the
   default settings insert
 * Login works again (constructor of flexibleAccess in PLC/plc.class.php)
 * Plugin hook system no longer fatals (phphooks.class.php)
 * Further PHP 8 fatals fixed in the public form, reservation detail and the translation files

2012-12-08 == mySeat v0.2160 == Ap.Muthu - http://github.com/apmuthu/myseat

 * Multi Property Enabled - when plc_user role = 1
 * Forum Fixes and features incorporated
 * Code cleanup
 * $settings['mailCharset'] in config.general.php
 * Typos corrected
 * PHP Notices fixed - missing variable checks done
 * TimeZone values updated
 * Asia/Singapore TimeZone incorporated
 * tooltip over day off in online reservation datepicker
 * property_grid zip field display
 * export_page, hooks fixed

2012-08-06 == mySeat v0.2150 == Sebastien Fanals - http://github.com/fanals/myseat

 * DB Table Prefixes enables multiple mySeat installs in one DB
 * mail fixed
 * local_mail plugin - GMail and HotMail SMTP enabled and tested working
 * $settings['emailSMTP'] in config.general.php

2012-01-18 == mySeat v0.2134 == Bernd Orttenburger - http://github.com/myseat/myseat
- Dutch language file improvements
- small bugfixes

There is a database update necessary for 0.195 version and up!


INSTALLATION
=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=
SEE ONLINE DOCUMENTATION FOR MORE DETAILS: http://www.myseat.us/API 
mySeat is easy to install.
Under most circumstances installing mySeat is a very simple process
and takes less than ten minutes to complete.

Before starting the automatic installer follow these instructions:
Create a database for mySeat on your web server.
Create a MySQL user who has all privileges for accessing and modifying it.
Open file WEBROOT/config/config.general.php in a text editor and fill in your database details.
Browse to your new mySeat site to the directory http://IP.OR.DOMAIN/PATH/install
This will take you to the mySeat automatic installer with small explanations.


UPDATE
=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=
To update mySeat to a newer version, it is not necessary to do a full install.
Just replace the old files on the web server, except the WEBROOT/config folder.
If there is a need to change or extend the database, it is clearly stated.
To update the database, point your web browser to mySeat update script at
http://IP.OR.DOMAIN/PATH/install/update.php


MULTILINGUAL
=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=
mySeat is actually translated into 9 languages:
English
German
Spanish
French
Dutch
Swedish
Italian
Chinese
Danish


GNU LICENSE
=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=
Copyright
mySeat is free software: you can redistribute it and/or modify it under the terms of the
GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or any later version.
mySeat is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied
warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the GNU General Public License for more details.
You should have received a copy of the GNU General Public License along with mySeat? 
If not, see <http://www.gnu.org/licenses/>.


mySeat? 
If not, see <http://www.gnu.org/licenses/>.


