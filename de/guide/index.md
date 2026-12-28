<!-- Language: de -->

Source: https://tapebytes.lucasciacca.com/de/guide/

Daten auf Kassette: Anleitung und Kapazität — TapeBytes

Lerne, Dateien auf Kassette aufzunehmen und wiederherzustellen. Schätze die Kapazität von C60 und C90 und vergleiche FSK mit experimentellem Stereo-DQPSK.

HANDBUCH / VOR DER AUFNAHME

# Daten auf Audiokassetten speichern

## Technische Anleitungen

- [Wie TapeBytes eine Datei in Audio für Kassette umwandelt](https://tapebytes.lucasciacca.com/de/guide/dateien-in-kassettenaudio-umwandeln/) Verfolge eine Textdatei bis zur WAV-Aufnahme und probiere aus, wie du die Originaldatei wiederherstellst.

- [Was WAV und PCM im Kassettenaudio speichern](https://tapebytes.lucasciacca.com/de/guide/wav-und-pcm-format/) Lerne, was 48 kHz und 16 Bit bedeuten und warum die Beispiel-WAV-Datei größer als der übertragene Text ist.

- [Wie du Dateien aus einer Kassetten-WAV wiederherstellst](https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/) Probiere die Beispiel-WAV-Datei aus und erfahre, wie TapeBytes die Dateien prüft und fehlende Blöcke meldet.

- [Wie viele Daten passen auf eine C60 oder C90?](https://tapebytes.lucasciacca.com/de/guide/datenkapazitaet-kassette-c60-c90/) Schätze die Datenmenge pro Seite ab und vergleiche Mono, Stereodaten und Aufnahmen mit zwei Kopien.

- [Wie FSK und 4-FSK im Kassettenaudio funktionieren](https://tapebytes.lucasciacca.com/de/guide/fsk-und-4fsk-modulation/) Verfolge eine Bitfolge und sieh, wie vier Töne mehr Daten übertragen können als zwei.

- [Wie die Bandgeschwindigkeit die Wiederherstellung beeinflusst](https://tapebytes.lucasciacca.com/de/guide/bandgeschwindigkeit-wow-flutter/) Sieh, wie eine kleine Geschwindigkeitsabweichung die Datentöne verschiebt und wie TapeBytes die Leseposition korrigiert.

- [Kassettenkanäle: Stereodaten, Referenzton und Mono](https://tapebytes.lucasciacca.com/de/guide/stereodaten-referenzton-mono/) Sieh, was auf den Kanälen liegt und wie du eine geplante Pause von einem Anschlussproblem unterscheidest.

- [Wie TapeBytes Kassettendaten wiederherstellt und prüft](https://tapebytes.lucasciacca.com/de/guide/kopien-crc-reed-solomon/) Erfahre, wann eine zweite Kopie hilft, wie TapeBytes Dateien prüft und wann Reed–Solomon fehlende Blöcke ersetzt.

- [Was ist Reed–Solomon und wie stellt es fehlende Daten wieder her?](https://tapebytes.lucasciacca.com/de/guide/reed-solomon-fehlerkorrektur/) Eine Einführung in die Reed–Solomon-Fehlerkorrektur mit Diagrammen, Beispielen aus Netzwerken, QR-Codes und Band sowie Bibliotheken.

- [Wie der C60-Prototyp mit Stereo-DQPSK funktioniert](https://tapebytes.lucasciacca.com/de/guide/c60-prototyp-dqpsk-stereo/) Verstehe die Schätzung von 4,28 MB für den C60-Prototyp und prüfe sie mit einer Aufnahme auf deinem Deck.

## Deine erste vollständige Hin- und Rückwandlung

- Wähle unter Kodieren eine kleine Datei aus. Für den ersten Versuch kannst du die Voreinstellungen verwenden.
- Erzeuge die WAV-Datei. Prüfe vor der Aufnahme, ob sich die Datei daraus wiederherstellen lässt.
- Stelle im Studio den Pegel ein. Drücke REC am Deck, starte die Wiedergabe und lass sie bis zum Ende laufen.
- Spule zurück. Zeichne unter Dekodieren den Ton vom Deck auf oder öffne eine bereits aufgezeichnete WAV-Datei. Lade die Datei nach der Prüfung herunter.

### Wie das Audiosignal die Dateien überträgt

TapeBytes stellt Dateien durch Töne dar und speichert das Signal in einer WAV-Datei. Beim Wiederherstellen liest es die Töne, fügt die Abschnitte zusammen und prüft die Dateien.

Die Daten liegen links. Der Dauerton rechts hilft, die Bandgeschwindigkeit zu verfolgen. Schalte den Referenzton aus, wenn du beide Kanäle für Daten nutzen willst.

Verwende für Mono eine einzelne, getrennte Spur. Mit einer Kopie der Stereodaten brauchst du beide Spuren. Bei zwei Kopien kann eine vollständige Spur genügen, wenn alle ihre Blöcke lesbar sind. Für den Referenzton brauchst du beide Kanäle.

### Lokale Verarbeitung

Dateien und Audio bleiben in diesem Tab. Keine Konten oder Datei-Uploads. Die Website integriert Google Tag Manager. Berechtigungen für Audiogeräte werden erst angefordert, wenn du die entsprechenden Funktionen nutzt. Für Audioeingänge sind ein kompatibler Browser und HTTPS oder localhost erforderlich.

## Dateien bei schwankender Bandgeschwindigkeit wiederherstellen

Ein Deck kann das Band etwas schneller oder langsamer abspielen. Ein Dauerton rechts hilft TapeBytes, den Änderungen zu folgen. Ohne diesen Ton kann TapeBytes das richtige Tempo in den Datentönen suchen.

### Praktische Grenzen

Ein Deck kann hohe Töne abschwächen oder das Signal kann an einer Bandstelle ausfallen. Beginne mit einer kurzen Aufnahme und prüfe die wiederhergestellte Datei, bevor du eine ganze Seite bespielst.

### Anschlüsse prüfen

Halte linken und rechten Kanal getrennt. Gleiche die Abtastraten von Ein- und Ausgang ab und vermeide eine Mischung aus Direktmonitoring und Wiedergabe. Stelle bei der Fast Track Pro während der Aufnahme Mix auf PB.

### Knacken oder fehlende Referenz?

Prüfe bei Knacken zuerst die Pegel und Anschlüsse. Prüfe dann, ob Eingang und Ausgang des Audiointerfaces auf 48 kHz stehen, also auf 48.000 Abtastwerte pro Sekunde. Unter macOS geht das in Audio-MIDI-Setup. Schalte danach den Eingang in TapeBytes aus und wieder ein und versuche eine neue Aufzeichnung.

### Animation und Barrierefreiheit

Animationen folgen dem tatsächlichen Fortschritt. Anzeigen verwenden das Audiosignal. Reduzierte Bewegung deaktiviert dekorative Animationen; ausgeblendete Tabs stoppen visuelle Aktualisierungen.

Die Ansage nennt die Website zur Wiederherstellung: tapebytes.lucasciacca.com. Sie hilft, die Aufnahme später zuzuordnen.

## Wie viele Daten passen auf eine Audiokassette?

Eine C60 bietet 30 Minuten pro Seite, eine C90 45. Bei zwei Datenkanälen mit je 2.400 bit/s schätzt TapeBytes für eine C90 etwa 1,19 MB Archivdaten pro Seite mit einer Kopie oder 595 kB mit zwei. Prüfe die Dauer mit deinen Dateien und Einstellungen unter Kodieren.

[Kapazität unter Kodieren schätzen](https://tapebytes.lucasciacca.com/de/encode/)

## Welche Geräte brauche ich?

Verbinde für einen Bandversuch ein Stereo-Kassettendeck mit Line-Ein- und -Ausgang mit dem Computer. Ein USB-Audiointerface kann diese Anschlüsse bereitstellen. Das Erzeugen und Dekodieren einer WAV-Datei kannst du auch ohne diese Geräte ausprobieren.

## Kann ich jede Kassettenaufnahme dekodieren?

TapeBytes liest sein eigenes Datenformat einschließlich unterstützter älterer Versionen. Es ist kein allgemeiner Decoder für Commodore-, ZX-Spectrum- oder Kansas-City-Standard-Kassetten und kein Werkzeug zur Musikdigitalisierung. Beginne mit einer kleinen Datei und prüfe Aufnahme und Wiederherstellung mit deinen Geräten.

## Der C60-Prototyp mit höherer Kapazität

Der C60-Prototyp nutzt beide Kanäle, um mehr Daten zu übertragen. Bei 6.000 bit/s pro Kanal schätzt die Software etwa 4,28 MB gepackte Daten für beide Seiten. Ein Bandversuch zeigt, wie viel du mit deinem Deck wiederherstellen kannst.

Öffne unter Kodieren den C60-Prototyp. Wenn du zwei WAV-Dateien herunterlädst, nimm die erste auf Seite A und die zweite auf Seite B auf. Du kannst beide Aufzeichnungen in beliebiger Reihenfolge unter Dekodieren öffnen. TapeBytes prüft den Inhalt, sobald alle nötigen Abschnitte vorliegen.

[Kassettenaudio-Decoder öffnen](https://tapebytes.lucasciacca.com/de/decode/)
[Technische Dokumentation auf Englisch lesen](https://github.com/Silverkron/tapebytes/blob/main/docs/README.md)
