spielRaum Academy — Website-Handoff
Stand / revision: 30 December 2026, published Site version 13

DEUTSCH
=======
1. ZIP entpacken und index.html öffnen; alle Dateien und den Ordner assets/
   in derselben Struktur belassen.
2. Die Website ist statisch, ohne Build-Schritt, Framework oder Datenbank.
   Zum Hosten den Inhalt dieses Ordners in das Web-Root eines statischen
   Webservers kopieren. Für lokale Entwicklung kann optional ein statischer
   HTTP-Server verwendet werden (z. B. python3 -m http.server 8000).
3. content.js enthält die Inhalte aller vier Unterseiten und deren Bildpfade.
   app.js steuert Navigation, Medienwiedergabe, Seminar-Anfrage und Auswahl.
   style.css enthält das responsive Design; index.html die Startseite.
4. Alle aktuell eingebauten Bilder, Logos, Portraits und das vorhandene
   MP4-Hintergrundmedium befinden sich im Ordner assets/.
   Die aktualisierte ESS05-Gartenansicht heißt ess05-garden-updated.webp.
5. Für neue echte Hintergrundvideos das in index.html am Videoelement
   hinterlegte data-src und ggf. poster bzw. die Bilder in der Slideshow
   austauschen. Aktuell nutzt die Startseite am Desktop das bestehende MP4
   (mit Bild-Fallback) und auf mobilen Geräten die Bild-Slideshow.
   Soll ein neues Video auch mobil automatisch laufen, muss die
   Medienabfrage in app.js sowie die zugehörige CSS-Regel angepasst werden.
   Videos möglichst als weboptimierte MP4-Datei (H.264), stumm und playsinline.
6. Virtual ESS: Die drei Formate sind auswählbar, aber noch nicht mit
   eigenen nachgelagerten Inhalten verbunden. Das Seminar-Anfrageformular
   öffnet das E-Mail-Programm; es gibt keinen serverseitigen Versand.
7. Keine Hosting-Zugangsdaten oder privaten Konfigurationsdateien enthalten.

ENGLISH
=======
1. Extract the ZIP and open index.html. Keep the assets/ folder and all files
   together. Deploy the folder's contents to any static web host; no build
   step, framework, or database is required.
2. content.js: all subpage content; app.js: navigation, media playback,
   seminar enquiry and selection controls; style.css: responsive styling;
   index.html: homepage. All currently used images and media are in assets/.
3. To add the final background videos, update the video data-src in index.html
   and, if desired, its poster/fallback slides. The current mobile version
   shows the image slideshow; enable mobile autoplay in app.js and style.css
   if needed. The included MP4 is the existing provisional background,
   not a newly generated Runway video.
4. Virtual ESS format buttons are selectable but do not yet open separate
   content. The enquiry form opens the visitor's email application.
5. No private hosting credentials or configuration are included.
