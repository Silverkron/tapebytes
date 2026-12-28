<!-- Language: de -->

Source: https://tapebytes.lucasciacca.com/de/guide/

Daten auf Kassette: Anleitung und Kapazität — TapeBytes

Lerne, Dateien auf Kassette aufzunehmen und wiederherzustellen. Schätze die Kapazität von C60 und C90 und vergleiche FSK mit experimentellem Stereo-DQPSK.

HANDBUCH / VOR DER AUFNAHME

# Daten auf Audiokassetten speichern

[Technische Anleitungen auf Englisch lesen](https://tapebytes.lucasciacca.com/guide/)

## Deine erste vollständige Hin- und Rückwandlung

- Unter Codieren Dateien, Modulation und Redundanz wählen. Die rechte Referenz ist standardmäßig aktiv.
- Stereo-WAV erzeugen: Daten links, 3-kHz-Referenz rechts. Die Sprachansage ist optional.
- Verwende im Studio das erzeugte WAV oder öffne eine gespeicherte Datei. Stelle den Pegel ein, drücke REC am Deck und starte den Countdown.
- Erfasse unter Dekodieren beide Kanäle oder öffne die WAV-Aufnahme. Wähle den zur Aufnahme passenden Kanalmodus und lade die geprüften Dateien herunter.

### Aufnahmeformate für FSK und 4-FSK

TapeBytes liest TVFSK001/002 und TVBLK003–005. Der Stereo-Datenmodus nutzt beide Kanäle. TVBLK005 verteilt die letzten Kopien über Kreuz, wenn das die Aufnahme verkürzt. Jedes wiederhergestellte Archiv und jede Datei werden auf Integrität geprüft.

Referenz aktiv: Daten links, 3-kHz-Referenz rechts. Deaktivieren, um beide Kanäle für Daten zu nutzen. Bei zwei Kopien wechseln die Blöcke zeitversetzt den Kanal; die Kapazität entspricht ungefähr einem Datenkanal.

Mono-Eingang: einen isolierten Kanal anschließen, niemals L + R mischen. Stereodaten ×1 benötigen beide Kanäle; bei ×2 enthält jeder vollständige Kanal alle Blöcke. Referenzkorrektur erfordert Stereo. Der linke Datenkanal kann ohne Korrektur gelesen werden. Der neue Stereodatenmodus muss noch am Kassettendeck geprüft werden.

### Lokale Verarbeitung

Dateien und Audio bleiben in diesem Tab. Keine Konten oder Datei-Uploads. Die Website integriert Google Tag Manager. Berechtigungen für Audiogeräte werden erst angefordert, wenn du die entsprechenden Funktionen nutzt. Für Audioeingänge sind ein kompatibler Browser und HTTPS oder localhost erforderlich.

## Dateien bei schwankender Bandgeschwindigkeit wiederherstellen

Eine separate 3-kHz-Referenz hilft bei der Nachführung der Bandgeschwindigkeit. Ohne sie kann der FSK-Decoder fehlende Blöcke mit adaptiver Zeitkorrektur erneut lesen, benachbarte Startphasen testen und fehlende Header suchen.

### Praktische Grenzen

Höhere Datenraten brauchen ein saubereres Signal. Übersteuerung und Aussetzer können alle Kopien eines Blocks beschädigen. Prüfe eine Aufnahme mit deinem eigenen Deck, bevor du dich darauf verlässt.

### Anschlüsse prüfen

Halte linken und rechten Kanal getrennt. Gleiche die Abtastraten von Ein- und Ausgang ab und vermeide eine Mischung aus Direktmonitoring und Wiedergabe. Stelle bei der Fast Track Pro während der Aufnahme Mix auf PB.

### Knacken oder fehlende Referenz?

Knackgeräusche können durch die eingestellte Abtastrate des Audiointerfaces entstehen, besonders wenn Eingang, Ausgang und die Audio-Engine des Browsers nicht übereinstimmen. Unter macOS das Audio-MIDI-Setup öffnen, das Interface auswählen und Eingang sowie Ausgang auf 48.000 Hz (48 kHz) stellen. Diese Abtastrate verwendet TapeBytes für WAV-Dateien. Anschließend den Eingang in TapeBytes deaktivieren und wieder aktivieren, um die Audioverbindung neu aufzubauen. Diese Einstellung ist unabhängig von der Frequenz des Referenztons (3 kHz). Bei weiteren Störungen Pegel, Anschlüsse und Treiber prüfen und mit einer Aufnahme aus Audacity vergleichen. Die Referenz kann fehlende Audiosamples nicht wiederherstellen.

### Animation und Barrierefreiheit

Animationen folgen dem tatsächlichen Fortschritt. Anzeigen verwenden das Audiosignal. Reduzierte Bewegung deaktiviert dekorative Animationen; ausgeblendete Tabs stoppen visuelle Aktualisierungen.

Die Ansage nennt die Website zur Wiederherstellung: tapebytes.lucasciacca.com. Sie hilft, die Aufnahme später zuzuordnen.

## Wie viele Daten passen auf eine Audiokassette?

Eine C60 hat 30 Minuten pro Seite, eine C90 hat 45. Bei 4-FSK mit 2.400 bit/s pro Kanal und Daten auf beiden Kanälen fasst eine C90 pro Seite etwa 1,19 MB mit einer Kopie oder 595 kB mit zwei Kopien. Metadaten und die Sprachansage brauchen Platz. Verwende die Schätzung unter Kodieren für deine Dateien.

[Kapazität unter Kodieren schätzen](https://tapebytes.lucasciacca.com/de/encode/)

## Welche Geräte brauche ich?

Einen Stereo-Kassettenrekorder mit Line-Eingang und -Ausgang, passende Kabel und einen Computer mit Stereo-Audioeingang und -ausgang. Eine USB-Audioschnittstelle kann diese Anschlüsse bereitstellen. Erzeuge zunächst eine WAV-Datei und prüfe sie direkt unter Dekodieren, bevor du eine Kassette aufnimmst.

## Kann ich jede Kassettenaufnahme dekodieren?

TapeBytes liest sein eigenes Datenformat einschließlich unterstützter älterer Versionen. Es ist kein allgemeiner Decoder für Commodore-, ZX-Spectrum- oder Kansas-City-Standard-Kassetten und kein Werkzeug zur Musikdigitalisierung. Beginne mit einer kleinen Datei und prüfe Aufnahme und Wiederherstellung mit deinen Geräten.

## Experimentelles Stereo-DQPSK für C60

DQPSK bietet 4.800 oder 6.000 bit/s pro Kanal. Bei 6.000 bit/s ergibt die Softwareplanung rund 4,28 MB gepackte Daten für beide Seiten einer nominellen C60. Der Modus nutzt Pilotton und Reed–Solomon-Korrektur. Prüfe Kapazität und Wiederherstellung mit deinem Deck.

Öffne unter Kodieren den C60-Prototyp und bereite die Dateien vor. Nimm jede heruntergeladene WAV-Datei auf der zugehörigen Seite auf und importiere die Aufnahmen in beliebiger Reihenfolge unter Dekodieren. TapeBytes prüft zuerst das gesamte Archiv.

[Kassettenaudio-Decoder öffnen](https://tapebytes.lucasciacca.com/de/decode/)
[Technische Dokumentation auf Englisch lesen](https://github.com/Silverkron/tapebytes/blob/main/docs/README.md)
