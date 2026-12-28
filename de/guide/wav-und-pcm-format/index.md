<!-- Language: de -->

Source: https://tapebytes.lucasciacca.com/de/guide/wav-und-pcm-format/

Was WAV und PCM im Kassettenaudio speichern — TapeBytes

Lerne, was 48 kHz und 16 Bit bedeuten und warum die Beispiel-WAV-Datei größer als der übertragene Text ist.

[Technische Anleitungen](https://tapebytes.lucasciacca.com/de/guide/)

# Was WAV und PCM im Kassettenaudio speichern

Die Beispiel-WAV-Datei dauert etwa vier Sekunden und belegt rund 385 kB. Daraus gewinnt TapeBytes einen Text von 15 Byte. Der Unterschied ergibt sich daraus, was eine WAV-Datei speichert.

## Auf dieser Seite

- [Was steckt in einer WAV-Datei?](https://tapebytes.lucasciacca.com/de/guide/wav-und-pcm-format/#section-1)
- [Was bedeuten 48 kHz und 16 Bit?](https://tapebytes.lucasciacca.com/de/guide/wav-und-pcm-format/#section-2)
- [Wie findet ein Player den Beginn der Audiodaten?](https://tapebytes.lucasciacca.com/de/guide/wav-und-pcm-format/#section-3)
- [Warum ist WAV so viel größer als der Text?](https://tapebytes.lucasciacca.com/de/guide/wav-und-pcm-format/#section-4)
- [Wie speichere ich eine Aufnahme vom Band?](https://tapebytes.lucasciacca.com/de/guide/wav-und-pcm-format/#section-5)

## Beispiel überprüfen

[Originaltext herunterladen](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Beispiel-WAV herunterladen](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## Was steckt in einer WAV-Datei?

Eine WAV-Datei enthält die Zahlen, aus denen sich ein Ton wiedergeben lässt. Jede Zahl beschreibt den Signalpegel zu einem Zeitpunkt und heißt Abtastwert. Der Dateikopf erklärt, wie der Player diese Werte liest.

TapeBytes erzeugt Töne aus den Daten und speichert ihre Abtastwerte direkt. Diese Darstellung heißt PCM. Der Player gibt den Ton wieder. TapeBytes interpretiert zusätzlich die Tonfolge, um den Text zu rekonstruieren.

## Was bedeuten 48 kHz und 16 Bit?

Bei 48 kHz speichert TapeBytes 48.000 Abtastwerte pro Sekunde und Kanal. Eine Schwingung bei 1.200 Hz umfasst 40 Werte, bei 2.400 Hz sind es 20.

Ein Wert mit 16 Bit belegt zwei Byte. Bei Mono gibt es einen Wert pro Zeitpunkt. Bei Stereo folgt der rechte Wert auf den linken, zusammen vier Byte. Das Diagramm vergrößert die ersten Werte eines Beispieltons.

![Diagramm der ersten 24 Abtastwerte eines Datentons der Beispiel-WAV-Datei.](https://tapebytes.lucasciacca.com/guide-figures/wav-pcm-de.webp)

Jeder Punkt ist ein gespeicherter Wert. Die Linie hilft dir, den Pegelverlauf von einem Wert zum nächsten zu verfolgen.

## Wie findet ein Player den Beginn der Audiodaten?

Das Format ordnet Informationen in Abschnitte mit Name und Länge. Die Datei beginnt mit RIFF. Der Abschnitt fmt beschreibt die Abtastwerte und data enthält sie.

In der Beispiel-WAV-Datei kommen 44 Byte vor den Abtastwerten. Andere WAV-Dateien können zusätzliche Abschnitte haben. Der Player folgt deshalb den gespeicherten Längen bis zu data.

![In der Beispiel-WAV beginnt RIFF bei Byte 0, fmt bei 12, data bei 36 und die Abtastwerte beginnen bei 44.](https://tapebytes.lucasciacca.com/guide-figures/wav-header-de.webp)

Der Player liest das Audioformat vor den Werten. Byte 44 ist das erste der 385.280 Byte mit Abtastwerten.

## Warum ist WAV so viel größer als der Text?

Multipliziere 48.000 Zeitpunkte pro Sekunde mit zwei Byte für Mono oder vier für Stereo. Das ergibt 96.000 oder 192.000 Byte pro Sekunde Audio. Auch Start- und Prüftöne belegen Platz.

Im Monobeispiel gibt es 192.640 Werte. Bei zwei Byte je Wert und 44 Byte am Anfang ergeben sich 385.324 Byte. Die 15 Textbytes entstehen erst beim Lesen der Töne.

| PCM mit 48 kHz und 16 Bit | Byte pro Zeitpunkt | Audio-Byte pro Sekunde |
| --- | --- | --- |
| Mono | 2 | 96.000 |
| Stereo | 4 | 192.000 |

## Wie speichere ich eine Aufnahme vom Band?

Exportiere sie als PCM-WAV. Halte die Kanäle einer Stereoaufnahme getrennt. Verlustbehaftete Audiokompression und Rauschminderung können die Datentöne verändern.

Hat das Interface mit 44.100 Abtastwerten pro Sekunde aufgezeichnet, behalte diese Rate im Dateikopf. TapeBytes kann die Werte anpassen. Nur die Angabe auf 48.000 zu ändern würde die Wiedergabe beschleunigen.

## Quellen

- [Microsoft, Referenz zu RIFF und WAVE](https://learn.microsoft.com/en-us/windows/win32/xaudio2/resource-interchange-file-format--riff-)
- [Microsoft, Felder von WAVEFORMATEX](https://learn.microsoft.com/en-us/windows/win32/wmdm/-waveformatex)
- [Library of Congress, WAVE mit linearem PCM](https://www.loc.gov/preservation/digital/formats/fdd/fdd000002.shtml)
- [WAV-Erzeugung und Referenzton in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)

## Weitere Anleitungen

- [Wie TapeBytes eine Datei in Audio für Kassette umwandelt](https://tapebytes.lucasciacca.com/de/guide/dateien-in-kassettenaudio-umwandeln/)
- [Wie du Dateien aus einer Kassetten-WAV wiederherstellst](https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/)
- [Wie FSK und 4-FSK im Kassettenaudio funktionieren](https://tapebytes.lucasciacca.com/de/guide/fsk-und-4fsk-modulation/)
- [Kassettenkanäle: Stereodaten, Referenzton und Mono](https://tapebytes.lucasciacca.com/de/guide/stereodaten-referenzton-mono/)

[Kapazität unter Kodieren schätzen](https://tapebytes.lucasciacca.com/de/encode/)
