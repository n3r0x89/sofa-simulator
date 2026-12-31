# Assi Simulator – Programmdateien

`index.html` lädt alle Dateien aus der Liste `F` (in dieser Reihenfolge), setzt sie zusammen und startet sie als **ein** Programm.
Deshalb können alle Dateien gegenseitig ihre Funktionen und Variablen benutzen, genau wie früher in der einen großen Datei.

| Datei | Inhalt |
|---|---|
| 01-kern.js | Version, Spielstand, Töne, Texte, Hilfsfunktionen, XP, Uhrzeit |
| 02-grafik.js | Bilder laden, Aufbau des Bildschirms, Zimmer, Fernseher, Tisch, Hände |
| 03-aktionen.js | Trinken, Rauchen usw., Tipps, Antippen/Wischen |
| 04-besucher.js | Ereignisse, Besucher, Anrufe, Zeitplan |
| 05-menues.js | Menüs, Laden, Katalog, Handy, Tagebuch, Erfolge, Video, Aufgaben, Name |
| 06-minispiele.js | Minispiele |
| 07-erweiterungen.js | Selbstgespräche, Entzug, Versteck, Heft, Stereo, Telefon, Rangliste |
| 08-gaeste.js | Streiche, Gast in der Wohnung, Tattoos, Weihnachten, Nikolaus |
| 09-tutorial.js | Tutorial beim ersten Start |
| 10-frau.js | Frauen-Modus |
| 11-fuggi.js | Fuggi, Dreckskobold, „Was ist neu?“, Beziehung |
| 12-getraenke-essen.js | Getränke, Heiligabend, Icons, Rubbellos, Lotto, Trinkspiele, Essen |
| 13-bude.js | Tapeten, Poster, Dart, Haustiere |
| 14-kneipe.js | Kneipe „Zum feuchten Furz“ |
| 15-horoskop.js | Horoskop, Medaillen, App-Anleitung, Bier-Rudi |
| 16-story.js | Story-Modus „30 Tage bis zum Rauswurf“ |
| 17-extras.js | Album, Mutti, Botengänge, Rallye, Quiz, Silvester, Neujahr |
| 18-waschbaer.js | Waschbär |
| 19-reparaturen.js | Nachträgliche Reparaturen, Blasen wegtippen, Adventskalender |
| 21-stammtisch.js | Würfelspiel „Letzte Runde“ in der Kneipe (Spiel liegt in `/stammtisch/`), wird vor 20-start.js geladen |
| 22-assiblock.js | Brettspiel „Assi-Block“ in der Kneipe (Spiel liegt in `/block/`), wird vor 20-start.js geladen |
| 23-icons.js | Ersetzt Emojis überall in Menüs durch eigene Bilder (Liste `EM`), Icons aus vorhandenen Bildern: `tools/icons_aus_sprites.py` |
| 20-start.js | Anzeige, Spielschleife, Knöpfe, Start |

Neue Version: `python3 tools/bump_story.py` · Live stellen: `python3 tools/release_story.py`
