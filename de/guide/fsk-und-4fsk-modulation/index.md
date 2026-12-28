<!-- Language: de -->

Source: https://tapebytes.lucasciacca.com/de/guide/fsk-und-4fsk-modulation/

Wie FSK und 4-FSK im Kassettenaudio funktionieren — TapeBytes

Verfolge eine Bitfolge und sieh, wie vier Töne mehr Daten übertragen können als zwei.

[Technische Anleitungen](https://tapebytes.lucasciacca.com/de/guide/)

# Wie FSK und 4-FSK im Kassettenaudio funktionieren

TapeBytes kann einen tiefen Ton für 0 und einen hohen für 1 verwenden. So funktioniert diese Regel, und so ändert sie sich mit vier Tönen.

## Auf dieser Seite

- [Wie kann ein Ton Daten darstellen?](https://tapebytes.lucasciacca.com/de/guide/fsk-und-4fsk-modulation/#section-1)
- [Was übertragen zwei Töne?](https://tapebytes.lucasciacca.com/de/guide/fsk-und-4fsk-modulation/#section-2)
- [Wie übertragen vier Töne doppelt so viele Daten?](https://tapebytes.lucasciacca.com/de/guide/fsk-und-4fsk-modulation/#section-3)
- [Worin unterscheiden sich Frequenz und Datenrate?](https://tapebytes.lucasciacca.com/de/guide/fsk-und-4fsk-modulation/#section-4)
- [Welches Profil soll ich auf meinem Deck testen?](https://tapebytes.lucasciacca.com/de/guide/fsk-und-4fsk-modulation/#section-5)

## Wie kann ein Ton Daten darstellen?

Wenn die Empfangsseite die Regel kennt, lässt sich 0, 1, 0 als tief, hoch, tief senden. Jeder Ton belegt ein kurzes Intervall, damit der Beginn des nächsten erkennbar ist.

Die Tonfrequenz für die Datenübertragung zu wechseln heißt Frequenzumtastung (FSK). Hertz (Hz) gibt an, wie viele Schwingungen ein Ton pro Sekunde durchläuft.

## Was übertragen zwei Töne?

Bei binärer FSK stehen 1.200 Hz für 0 und 2.400 Hz für 1. Die Wahl in einem Intervall heißt Symbol. Mit zwei Tönen trägt jedes Symbol ein Bit. Ein Byte belegt acht Intervalle.

Bei 1.200 bit/s gibt es 1.200 Intervalle pro Sekunde. Jedes dauert etwa 0,83 Millisekunden.

![Drei gleich lange Intervalle für 0, 1, 0. Außen liegt je eine Schwingung und in der Mitte liegen zwei.](https://tapebytes.lucasciacca.com/guide-figures/binary-tones-de.webp)

Lies von links nach rechts. Der mittlere Ton schwingt in derselben Zeit zweimal, in der der tiefere Ton einmal schwingt.

## Wie übertragen vier Töne doppelt so viele Daten?

Jede Frequenz kann ein Bitpaar darstellen: 1.200 Hz für 00, 2.400 Hz für 01, 3.600 Hz für 10 und 4.800 Hz für 11. Für 00011011 genügen vier Intervalle. 0x1B ist eine andere Schreibweise für dasselbe Byte.

Vergleiche im Diagramm, wie viele Schwingungen in gleich lange Intervalle passen. Bei höherer Frequenz sind es mehr.

| Bits im Symbol | Ton bei 4-FSK mit 2.400 bit/s |
| --- | --- |
| 00 | 1.200 Hz |
| 01 | 2.400 Hz |
| 10 | 3.600 Hz |
| 11 | 4.800 Hz |

![Wellenform von Byte 0x1B. Vier gleich lange Intervalle stehen für 00 bei 1.200 Hz, 01 bei 2.400 Hz, 10 bei 3.600 Hz und 11 bei 4.800 Hz.](https://tapebytes.lucasciacca.com/guide-figures/fsk-de.webp)

Die Streifen sind gleich lang. Der Ton darin steht jeweils für das darüber angegebene Bitpaar.

## Worin unterscheiden sich Frequenz und Datenrate?

Hertz zählt die Schwingungen des Tons. Baud zählt die Symbolintervalle pro Sekunde. Bit pro Sekunde sagt, wie viele Daten diese Symbole zusammen tragen.

FSK mit 1.200 bit/s und 4-FSK mit 2.400 bit/s wählen je 1.200 Töne pro Sekunde. Bei 4-FSK enthält jede Wahl zwei Bits.

## Welches Profil soll ich auf meinem Deck testen?

Beginne mit einer kleinen Datei und einem Profil mit zwei Tönen. Prüfe erst die WAV-Datei, dann das Band. Wenn du die Datei wiederherstellen kannst, teste 4-FSK mit denselben Anschlüssen und vergleiche Dauer und Ergebnis.

Ein Deck kann hohe Töne abschwächen. Die nutzbare Rate ist diejenige, bei der du die gesamte Datei zurückbekommst. Ein Abtastwert in der Tabelle beschreibt den Tonpegel zu einem Zeitpunkt. Die WAV-Datei speichert 48.000 davon je Sekunde und Kanal.

| Profil | Datenrate pro Kanal | Symbolrate | Abtastwerte pro Intervall bei 48 kHz | Töne in Hz |
| --- | --- | --- | --- | --- |
| FSK 300 | 300 bit/s | 300 Baud | 160 | 1.200 / 2.400 |
| FSK 600 | 600 bit/s | 600 Baud | 80 | 1.200 / 2.400 |
| FSK 1.200 | 1.200 bit/s | 1.200 Baud | 40 | 1.200 / 2.400 |
| 4-FSK 1.200 | 1.200 bit/s | 600 Baud | 80 | 1.200 / 1.800 / 2.400 / 3.000 |
| 4-FSK 2.400 | 2.400 bit/s | 1.200 Baud | 40 | 1.200 / 2.400 / 3.600 / 4.800 |

## Quellen

- [TapeBytes-Code für FSK-Kodierung und Blockverarbeitung](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Microchip TB3350, FSK-Modulation und -Demodulation](https://ww1.microchip.com/downloads/aemDocuments/documents/MCU08/ApplicationNotes/ApplicationNotes/TB3350-Freq-shitKeyModDemodulation-TCPeriph-AVR-EB-DS90003350.pdf)
- [GNU Radio, Symbolsynchronisation](https://wiki.gnuradio.org/index.php/Symbol_Sync)

## Weitere Anleitungen

- [Wie TapeBytes eine Datei in Audio für Kassette umwandelt](https://tapebytes.lucasciacca.com/de/guide/dateien-in-kassettenaudio-umwandeln/)
- [Was WAV und PCM im Kassettenaudio speichern](https://tapebytes.lucasciacca.com/de/guide/wav-und-pcm-format/)
- [Wie du Dateien aus einer Kassetten-WAV wiederherstellst](https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/)
- [Wie die Bandgeschwindigkeit die Wiederherstellung beeinflusst](https://tapebytes.lucasciacca.com/de/guide/bandgeschwindigkeit-wow-flutter/)
- [Wie viele Daten passen auf eine C60 oder C90?](https://tapebytes.lucasciacca.com/de/guide/datenkapazitaet-kassette-c60-c90/)

[Kapazität unter Kodieren schätzen](https://tapebytes.lucasciacca.com/de/encode/)
