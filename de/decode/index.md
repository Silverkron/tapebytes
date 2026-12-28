<!-- Language: de -->

Source: https://tapebytes.lucasciacca.com/de/decode/

Dateien aus Kassette oder WAV wiederherstellen — TapeBytes

Stelle Dateien aus einer WAV-Aufnahme oder einem Stereoeingang wieder her. TapeBytes folgt Schwankungen der Bandgeschwindigkeit und prüft CRC32 und SHA-256.

03 / AUDIO ZU DATEIEN

# Dateien aus Kassettenaudio wiederherstellen.

Öffne eine WAV-Datei oder zeichne den Ton während der Bandwiedergabe auf. TapeBytes prüft die Dateien vor dem Download.

✓ Alles bleibt auf diesem Gerät CRC32 + SHA-256

Audioeingang

Wenn dein Gerät fehlt, klicke auf Aktualisieren und erlaube den Mikrofonzugriff.

Playback

Eingang auswählen und Monitor aktivieren. Die Aufnahme startet separat.

Audiokanäle Stereo

Mono

TapeBytes schlägt anhand der Gerätekanäle Mono oder Stereo vor. Du kannst die Auswahl ändern und angeben, ob du einen Referenzton aufgenommen hast.

Referenzton

Die Daten liegen links. Der Dauerton rechts hilft, die Bandgeschwindigkeit zu verfolgen. Schalte den Referenzton aus, wenn du beide Kanäle für Daten nutzen willst.

Anschlüsse und Funktionsweise

Verwende für Mono eine einzelne, getrennte Spur. Mit einer Kopie der Stereodaten brauchst du beide Spuren. Bei zwei Kopien kann eine vollständige Spur genügen, wenn alle ihre Blöcke lesbar sind. Für den Referenzton brauchst du beide Kanäle.

01 / BANDEINGANG

## Von deinem Kassettendeck

STEREO / PCM

L · Daten −∞ dBFS

Frequenzspektrum 0 — 8 kHz

R · Referenz −∞ dBFS

Frequenzspektrum 0 — 8 kHz

R · Referenz Gemessene Referenzfrequenz — Hz

Eingang aktivieren, um die Referenz zu messen.

Auto stop

ⓘ

Nach Erkennung eines Signals wartet TapeBytes, bis alle Kanäle für die eingestellte Dauer leise bleiben. Dann beendet es die Aufzeichnung und dekodiert. Wenn Geräusche den Stopp verhindern, beende die Aufzeichnung manuell.

Wartezeit ohne Signal

Audioberechtigung wird bei Bedarf angefordert. Die Aufnahme läuft bis zum Stopp und nutzt Browserspeicher.

ODER / WAV-DATEI

## Aus einer Audiodatei

Wähle die von TapeBytes erzeugte WAV-Datei oder deine Aufnahme vom Deck.

WAV-Datei auswählen Automatische Profilerkennung · getrennte Audiokanäle

Prüfe mit dieser Schaltfläche die zuletzt erzeugte WAV-Datei, bevor du sie auf Band aufnimmst.

## Vor dem Download geprüft

TapeBytes prüft die Abschnitte aus dem Audiosignal und den Inhalt der wiederhergestellten Dateien. Nach erfolgreicher Prüfung findest du hier die Downloads.

✓ CRC32 + SHA-256

Wiederherstellung und Formatdetails

Verbinde für Stereo links mit Eingang 1 und rechts mit Eingang 2. TapeBytes speichert beide Kanäle, wenn das Gerät sie getrennt liefert. Beim Mithören wird der linke Kanal wiedergegeben.

Lass den Referenzton aktiviert, wenn er rechts aufgenommen wurde. Schalte ihn bei Stereodaten oder einer Monoaufnahme aus.

Eingang und Filter prüfen

Über Playback

Über den Standardausgang hören. Anfangs aus; bei Mikrofonen Kopfhörer verwenden. Beim Verlassen wird es ausgeschaltet.

Halte linken und rechten Kanal getrennt. Gleiche die Abtastraten von Ein- und Ausgang ab und vermeide eine Mischung aus Direktmonitoring und Wiedergabe. Stelle bei der Fast Track Pro während der Aufnahme Mix auf PB.

Konstante Bandgeschwindigkeitsabweichung automatisch korrigieren

Der Startton hilft, eine mittlere Geschwindigkeitsabweichung zu korrigieren. In Softwaretests funktionierte das bis ±5 %. Wenn FSK-Abschnitte fehlen, kann TapeBytes den Datentönen folgen und es erneut versuchen.

Der Startton hilft, die mittlere Geschwindigkeitsabweichung zu messen. Wenn Abschnitte fehlen, kann TapeBytes die Leseposition der Töne verschieben und es erneut versuchen.

Wiederhergestellte Dateien GEPRÜFT
