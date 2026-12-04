# eBook Chemie Klasse 10

Interaktives Begleitbuch **„Organische Chemie – Klasse 10“** für das Gymnasium in Baden-Württemberg (Bildungsplan 2016), optimiert für das iPad.

## Inhalt

1. Organische Chemie – der große Überblick (funktionelle Gruppen, Nomenklatur, Eigenschaften, Löslichkeit)
2. Kohlenwasserstoffe: Alkane, Alkene und Alkine
3. Alkohole – Alkanole
4. Oxidationsprodukte der Alkohole: Alkanale und Alkanone
5. Alkansäuren
6. Ester
7. Vernetzen und Wiederholen

## Funktionen

- A4-Seiten mit automatischen Seitenumbrüchen, druckbar bzw. als PDF speicherbar
- Kamera-Platzhalter: Foto oder Film aufnehmen, die Aufnahme ersetzt den Platzhalter
- Schreibflächen zum Tippen oder für den Apple Pencil
- Gestufte Hilfen mit Vorlesefunktion, Audioaufnahmen
- Interaktive Übungen (Quiz, Zuordnen, Lückentext, Reihenfolge, Benennen, Rechnen) auf drei Niveaus
- Selbsteinschätzung am Kapitelende
- Alle Einträge werden nur lokal im Browser des Geräts gespeichert; Sicherung als Datei exportierbar

## Speichern der Schülereinträge

- Alle Einträge werden nur lokal auf dem jeweiligen Gerät gespeichert (kein Server, keine Anmeldung, keine Synchronisation).
- **Wichtig:** Das eBook zuerst über *Teilen → Zum Home-Bildschirm* installieren und dann nur noch dort öffnen. Im normalen Safari-Tab kann iPadOS gespeicherte Daten nach ca. 7 Tagen ohne Nutzung löschen; die Home-Bildschirm-App hat außerdem einen eigenen Speicher. Beim Öffnen in Safari erscheint dazu ein Hinweis.
- Jedes Schreibfeld, jeder Foto-Platzhalter und jede Übung hat eine **feste Kennung** (abgeleitet aus Kapitel, Abschnitt und Beschriftung). Updates des eBooks übernehmen deshalb alle bisherigen Einträge; neue Inhalte können jederzeit ergänzt werden. Wird die Beschriftung eines bestehenden Feldes oder der Titel eines Abschnitts geändert, beginnt dieses Feld leer.
- Regelmäßig über *Menü → Sicherung exportieren* sichern.

## Nutzung

Die gesamte App steckt in einer einzigen Datei: `index.html` (inklusive Schrift, Icons und Grafiken, keine externen Abhängigkeiten).

Über GitHub Pages ist das eBook im Browser erreichbar. Auf dem iPad in Safari öffnen und über **Teilen → Zum Home-Bildschirm** als App ablegen.

## Vorlesen und eingesprochene Audios

- Das eBook liest Arbeitsaufträge und Hilfen mit der besten deutschen Stimme des Geräts vor (Auswahl und Tempo im Menü). Formeln und Abkürzungen werden dabei ausgeschrieben gesprochen.
- Natürlicher klingen die „Premium“-Stimmen: iPad → Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Deutsch.
- **Eigene Aufnahmen:** Im Menü den *Einsprech-Modus* einschalten, Texte über 🎙 einsprechen, dann *Aufnahmen als ZIP exportieren*. ZIP entpacken und den Inhalt des Ordners `audio` (Audiodateien und `index.json`) hier im Repository in den Ordner `audio/` hochladen. Danach hören alle Schülerinnen und Schüler die eingesprochene Stimme statt der Computerstimme.

## Offline arbeiten

Nach dem ersten Öffnen mit Internet funktioniert das eBook auch **ohne Internetverbindung** (Service Worker `sw.js`):

- das komplette eBook mit allen Übungen, Hilfen, Schreibflächen, Kamera, Audioaufnahmen und Vorlesen,
- die eingebundenen Anwendungen im Ordner `apps/` (Organisch oder nicht?, Advance Organizer, Memory: Organische Stoffklassen, Domino: Organische Stoffklassen, IUPAC-Nomenklatur, Löslichkeit organischer Stoffe) – sie öffnen sich in einem Vollbild-Fenster innerhalb des eBooks,
- eingesprochene Audios (`audio/`) und das Video (`media/zuckerverkohlung.mp4`), die beim Öffnen mit Internet automatisch auf das Gerät geladen werden.

Mit Internet wird immer die neueste Fassung geladen; offline wird die zuletzt gespeicherte verwendet. Externe Anwendungen (TaskCards) sind mit „nur mit Internet“ gekennzeichnet.

Neue Anwendungen: HTML-Datei in `apps/` ablegen und in `sw.js` in die Liste `CORE` eintragen.

Hinweis: „Organisch oder nicht?“ lädt die Schrift *Archivo* von Google Fonts; ohne Internet wird automatisch die Systemschrift verwendet.

## Videos

Kapitel 1.1 öffnet beim Antippen ein Video-Fenster (Zuckerverkohlung mit konzentrierter Schwefelsäure). Das Video wird als `media/zuckerverkohlung.mp4` in dieses Repository hochgeladen (GitHub: Ordner `media` → *Add file → Upload files*). Solange die Datei fehlt, zeigt das Fenster einen Hinweis, dass das Video folgt.
