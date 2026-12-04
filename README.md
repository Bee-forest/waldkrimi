# Waldkrimi der FBG Dürrbachgrund

Web-App (ohne Scrollen, ein Bildschirm pro Schritt, mit Karte) für ein GPS-Escape-Spiel mit Forst-Thema – zwei Fälle auf derselben Strecke:

- **Familie:** Die verschwundene Königseiche
- **Profi:** Tod am Polter

Spielen: https://bee-forest.github.io/waldkrimi/ · Testmodus ohne GPS: https://bee-forest.github.io/waldkrimi/?test

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `index.html` | App (Oberfläche und Spiellogik) |
| `spiel-daten.js` | Alle Texte, Rätsel, Lösungen, Koordinaten – hier wird angepasst |
| `media/` | Audios, Videos, Bilder (Dateinamen siehe `LIESMICH.txt`) |
| `sw.js`, `manifest.json` | Offline-Modus und „Zum Startbildschirm hinzufügen“ |

Alle Stellen mit `TODO` in `spiel-daten.js` nach der Streckenbegehung ausfüllen. Fehlt eine Mediendatei, zeigt das Spiel den Sprechertext an.
