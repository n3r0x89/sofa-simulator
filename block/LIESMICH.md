# Assi-Block: Aufbau

Kein Build nötig: `index.html` lädt die Dateien in dieser Reihenfolge. Alle teilen sich dieselben Namen, deshalb jeden Namen nur einmal vergeben.

- `js/01-regeln.js`: Zahlen, Viertel, Felder, Figuren
- `js/02-karten.js`: Es klingelt und Briefkasten
- `js/03-texte.js`: Sprüche, Einleitung und Tipps von Moni
- `js/10-brett-szene.js`: 3D-Brett: Licht, Achteck, Tisch, Rand
- `js/11-brett-boden.js`: 3D-Brett: Feldbeschriftung, Wiese, Pflaster, Straße
- `js/12-brett-haeuser.js`: 3D-Brett: Häuser und Läden
- `js/13-brett-deko.js`: 3D-Brett: Autos, Bäume, Krüge, Fahnen
- `js/14-brett-figuren.js`: 3D-Brett: Figuren, Würfel, Kartenstapel
- `js/15-brett-bewegung.js`: 3D-Brett: Kamera, Bewegung, Bedienung
- `js/20-kern.js`: Spielstand, Geld, Miete, Schulden
- `js/21-ablauf.js`: Fragen, Runden, Züge, Zelle
- `js/22-handel.js`: Bauen, Handeln, Versteigern, Computergegner
- `js/23-felder.js`: Was auf den Feldern passiert
- `js/24-ton.js`: Töne
- `js/25-anzeige.js`: Bildschirme: Start, Brett, Ende
- `js/26-strassenkarten.js`: Straßenkarten und Kartensammlung
- `js/27-brett-flach.js`: Flaches Brett für Handys ohne 3D
- `js/28-start.js`: Knöpfe, neues Spiel, Startkarten, Pause, Regeln
- `js/28b-menue.js`: Hauptmenü, Optionen, Statistik, Zurück-Taste des Handys
- `js/29-los.js`: Klicks, Spielstand laden, Start
- `stil.css`: Aussehen
- `img/`, `fonts/`, `lib/three.min.js`

Neue Regel oder Zahl: meistens nur `01-regeln.js`. Neue Karte: `02-karten.js` (Bilder `br_0` bis `br_16` folgen der Reihenfolge von `BRIEF`).

## Geräusche
`ton/` enthält alle Geräusche als MP3, `js/24-ton.js` die Liste. Eigene Geräusche werden mit `klang/mach.py` gerechnet, der Rest stammt von sounddino.com (kostenlos, kommerziell erlaubt, laut Seite Stand 28.12.2026).
