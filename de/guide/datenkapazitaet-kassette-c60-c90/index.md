<!-- Language: de -->

Source: https://tapebytes.lucasciacca.com/de/guide/datenkapazitaet-kassette-c60-c90/

Wie viele Daten passen auf eine C60 oder C90? — TapeBytes

Schätze die Datenmenge pro Seite ab und vergleiche Mono, Stereodaten und Aufnahmen mit zwei Kopien.

[Technische Anleitungen](https://tapebytes.lucasciacca.com/de/guide/)

# Wie viele Daten passen auf eine C60 oder C90?

Mit zwei Datenkanälen bei je 2.400 bit/s und einer Kopie schätzt TapeBytes etwa 1,19 MB Archivdaten pro Seite einer C90. So ändern die Einstellungen diesen Wert.

## Auf dieser Seite

- [Wie viel Zeit habe ich auf einer Seite?](https://tapebytes.lucasciacca.com/de/guide/datenkapazitaet-kassette-c60-c90/#section-1)
- [Wie wirken sich Datenrate, Kanäle und Kopien aus?](https://tapebytes.lucasciacca.com/de/guide/datenkapazitaet-kassette-c60-c90/#section-2)
- [Welche Kapazität schätzt TapeBytes?](https://tapebytes.lucasciacca.com/de/guide/datenkapazitaet-kassette-c60-c90/#section-3)
- [Warum passt weniger auf das Band als im ersten Rechenbeispiel?](https://tapebytes.lucasciacca.com/de/guide/datenkapazitaet-kassette-c60-c90/#section-4)
- [Welche Einstellungen passen zu meinem Band?](https://tapebytes.lucasciacca.com/de/guide/datenkapazitaet-kassette-c60-c90/#section-5)

## Wie viel Zeit habe ich auf einer Seite?

C60 und C90 bezeichnen die gesamte Nennlaufzeit. Pro Seite sind das 30 beziehungsweise 45 Minuten. Wähle unter Kodieren die Laufzeit der Seite, ziehe bereits bespielte Zeit ab und lasse am Bandende etwas Spielraum.

Bei Standardprofilen erzeugst du eine WAV-Datei pro Seite. Die Bandkapazität zählt die darin übertragenen Daten. Die WAV-Datei am Computer speichert dagegen Abtastwerte für die gesamte Aufnahme.

## Wie wirken sich Datenrate, Kanäle und Kopien aus?

Eine C60-Seite dauert 1.800 Sekunden. Bei 2.400 bit/s wären auf einem Kanal bis zu 1.800 × 2.400 ÷ 8 = 540.000 Byte möglich, bevor Pausen und Prüfungen zählen.

Bei Stereodaten tragen beide Kanäle gleichzeitig Nutzdaten. Liegt rechts ein Referenzton, trägt nur links die Datei. Eine zweite Kopie verwendet einen Teil der Zeit erneut für dieselben Daten.

## Welche Kapazität schätzt TapeBytes?

Die Tabelle verwendet 4-FSK mit 2.400 bit/s pro Kanal. Dieses Profil stellt Daten mit vier Tonfrequenzen dar. Die Werte setzen die Nennlaufzeit ohne gesprochene Einleitung voraus.

Im Archiv sind die Dateiinhalte und die zur Wiederherstellung benötigten Angaben enthalten. Die letzte Spalte addiert zwei gleich konfigurierte Seiten. Im Diagramm steht MB für eine Million Byte.

| Kassette | Datenkanäle | Kopien | Archivbytes pro Seite | Archivbytes auf beiden Seiten |
| --- | --- | --- | --- | --- |
| C60 | 1 | 1 | 397.079 | 794.158 |
| C60 | 1 | 2 | 198.539 | 397.078 |
| C60 | 2 | 1 | 793.367 | 1.586.734 |
| C60 | 2 | 2 | 396.288 | 792.576 |
| C90 | 1 | 1 | 595.881 | 1.191.762 |
| C90 | 1 | 2 | 297.940 | 595.880 |
| C90 | 2 | 1 | 1.190.825 | 2.381.650 |
| C90 | 2 | 2 | 594.944 | 1.189.888 |

![Kapazität pro Seite mit Stereo-4-FSK. C60: 0,793 MB mit einer Kopie und 0,396 MB mit zwei. C90: 1,191 MB mit einer und 0,595 MB mit zwei.](https://tapebytes.lucasciacca.com/guide-figures/capacity-de.webp)

Vergleiche die Balken für dieselbe Kassette. Daran siehst du den Platzbedarf der zusätzlichen Kopie. Geschätzt wird das gesamte Archiv.

## Warum passt weniger auf das Band als im ersten Rechenbeispiel?

Ein nummeriertes Stück trägt höchstens 1.024 Byte. Davor sendet TapeBytes eine Pause, ein Startmuster und einen Blockkopf. Das dauert etwa 1,22 Sekunden, auch wenn der letzte Datenblock kürzer ist.

Dateinamen, Größen und Prüfwerte brauchen ebenfalls Platz. Eine gesprochene Einleitung kostet Zeit. Deshalb können gleich große Dateisammlungen WAV-Dateien unterschiedlicher Dauer ergeben.

![Bei einem vollen Block dauert der Anfang 1,223 Sekunden. Die 1.024 Datenbytes belegen 3,413 Sekunden.](https://tapebytes.lucasciacca.com/guide-figures/block-anatomy-de.webp)

Der violette Abschnitt ist auch für einen kürzeren Block nötig. Blau zeigt die Daten eines vollen Blocks bei 2.400 bit/s.

## Welche Einstellungen passen zu meinem Band?

Lade die tatsächlichen Dateien unter Kodieren und vergleiche die erwartete Dauer mit der übrigen Bandzeit. Mach eine kurze Probeaufnahme mit denselben Einstellungen und prüfe das vollständige Ergebnis.

Der C60-Prototyp verwendet ein eigenes Format. Bei 6.000 bit/s je Kanal schätzt er rund 4,28 MB gepackte Daten für beide Seiten. Die Anleitung zum Prototyp erklärt den Vergleich mit einer Bandprobe.

## Quellen

- [TapeBytes-Code für FSK-Kodierung und Blockverarbeitung](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Kapazität und Reparatur des C60-Prototyps in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [Audiomodi und Kapazität in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/docs/audio-modes.md)

## Weitere Anleitungen

- [Kassettenkanäle: Stereodaten, Referenzton und Mono](https://tapebytes.lucasciacca.com/de/guide/stereodaten-referenzton-mono/)
- [Wie FSK und 4-FSK im Kassettenaudio funktionieren](https://tapebytes.lucasciacca.com/de/guide/fsk-und-4fsk-modulation/)
- [Wie der C60-Prototyp mit Stereo-DQPSK funktioniert](https://tapebytes.lucasciacca.com/de/guide/c60-prototyp-dqpsk-stereo/)

[Kapazität unter Kodieren schätzen](https://tapebytes.lucasciacca.com/de/encode/)
