<!-- Language: de -->

Source: https://tapebytes.lucasciacca.com/de/guide/c60-prototyp-dqpsk-stereo/

Wie der C60-Prototyp mit Stereo-DQPSK funktioniert — TapeBytes

Verstehe die Schätzung von 4,28 MB für den C60-Prototyp und prüfe sie mit einer Aufnahme auf deinem Deck.

[Technische Anleitungen](https://tapebytes.lucasciacca.com/de/guide/)

# Wie der C60-Prototyp mit Stereo-DQPSK funktioniert

Der C60-Prototyp ist experimentell. Bei 6.000 bit/s je Kanal schätzt er rund 4,28 MB für beide Seiten. So kommt der Wert zustande, und so kannst du das Ergebnis auf Band prüfen.

## Auf dieser Seite

- [Was prüfe ich mit dem Prototyp?](https://tapebytes.lucasciacca.com/de/guide/c60-prototyp-dqpsk-stereo/#section-1)
- [Wie trägt ein Ton Daten, ohne seine Frequenz zu ändern?](https://tapebytes.lucasciacca.com/de/guide/c60-prototyp-dqpsk-stereo/#section-2)
- [Wie findet TapeBytes den Anfang eines Pakets?](https://tapebytes.lucasciacca.com/de/guide/c60-prototyp-dqpsk-stereo/#section-3)
- [Was passiert bei einer beschädigten Bandstelle?](https://tapebytes.lucasciacca.com/de/guide/c60-prototyp-dqpsk-stereo/#section-4)
- [Was nehme ich auf welcher Seite auf?](https://tapebytes.lucasciacca.com/de/guide/c60-prototyp-dqpsk-stereo/#section-5)
- [Wie viel passt auf eine C60?](https://tapebytes.lucasciacca.com/de/guide/c60-prototyp-dqpsk-stereo/#section-6)
- [Wie vergleiche ich die Datenraten auf meinem Deck?](https://tapebytes.lucasciacca.com/de/guide/c60-prototyp-dqpsk-stereo/#section-7)

## Was prüfe ich mit dem Prototyp?

Standard-FSK wählt in einem Intervall einen Ton. Der Prototyp nutzt mehrere Töne gleichzeitig auf beiden Kanälen und kann so in derselben Zeit mehr Daten übertragen.

Du kannst die erzeugte WAV-Datei direkt unter Dekodieren prüfen. Um das Deck zu testen, nimm das Signal auf Band auf und zeichne die Wiedergabe in Stereo auf.

## Wie trägt ein Ton Daten, ohne seine Frequenz zu ändern?

Die Phase beschreibt die Position innerhalb einer Schwingung. Stell dir einen rotierenden Zeiger vor. Rückst du ihn um eine Vierteldrehung vor, ändert sich seine Position um 90 Grad bei gleicher Drehgeschwindigkeit.

Ein Bitpaar wählt eine von vier Phasenänderungen zwischen zwei Intervallen. Das Verfahren heißt differenzielle Quadratur-Phasenumtastung (DQPSK). Bei 20 Tönen pro Kanal, zwei Bits je Ton und 150 Intervallen pro Sekunde ergeben sich 6.000 bit/s pro Kanal vor den zusätzlichen Signalen.

![Zwei Kurven desselben Tons zeigen eine Spitze, die in der zweiten Kurve eine Viertelschwingung früher auftritt.](https://tapebytes.lucasciacca.com/guide-figures/phase-shift-de.webp)

Vergleiche die farbigen Punkte. Eine Verschiebung um 90 Grad verlegt die Spitze um eine Viertelschwingung nach vorn. Die Zahl der Schwingungen in derselben Zeit bleibt gleich.

## Wie findet TapeBytes den Anfang eines Pakets?

Ein Paket ist ein Signalabschnitt, der einen Block trägt. Zwei kurze Impulse mit einer Pause dazwischen markieren dessen Anfang.

Ein Pilotton mit 6.000 Hz läuft danach auf jedem Kanal zusammen mit den Daten und hilft bei der Ausrichtung. Halte die Kanäle getrennt und wähle den Pegel so, dass die Spitzen erhalten bleiben.

![Spitzen in einem erzeugten Paket. Zwei Impulse mit Pause liegen vor den Datentönen und dem Pilotton.](https://tapebytes.lucasciacca.com/guide-figures/packet-start-de.webp)

Die beiden Impulse zeigen, wo die Suche beginnt. Die blauen Spitzen zeigen, wo der Pilotton die Daten begleitet.

## Was passiert bei einer beschädigten Bandstelle?

Der Prototyp ergänzt jede Gruppe mit bis zu 64 Datenblöcken um acht Reparaturblöcke. Das Reed–Solomon-Verfahren berechnet sie aus den Datenblöcken der Gruppe.

Bei einer vollen Gruppe können 64 von 72 gültigen Blöcken zur Wiederherstellung ausreichen. Ein langer Aussetzer oder der Verlust eines ganzen Kanals kann die Reparaturgrenze überschreiten. TapeBytes bietet Dateien erst nach der Prüfung an.

## Was nehme ich auf welcher Seite auf?

TapeBytes sammelt die Dateien in einem Archiv. Wenn der Browser es unterstützt, probiert es gzip und Brotli aus. Diese Verfahren komprimieren verlustfrei. Eine komprimierte Version wird nur verwendet, wenn sie kleiner ist.

Passt das Archiv auf eine Seite, lade die WAV-Datei für Seite A herunter. Andernfalls nimm jede der beiden WAV-Dateien auf ihrer Seite auf. Unter Dekodieren kannst du die Aufzeichnungen in beliebiger Reihenfolge öffnen.

## Wie viel passt auf eine C60?

Eine C60 hat nominell 30 Minuten pro Seite. Bei 6.000 bit/s je Kanal schätzt die Software etwa 2,14 MB gepackte Daten je Seite und rund 4,28 MB insgesamt. Zeit für Synchronisation und Reparaturdaten ist bereits eingerechnet.

Das Diagramm vergleicht beide Datenraten. Die Größe des Archivs kann durch Kompression und Angaben zur Wiederherstellung von der Größe der Originaldateien abweichen.

| Datenrate pro Kanal | Gepackte Bytes pro C60-Seite | Gepackte Bytes auf beiden Seiten |
| --- | --- | --- |
| 4.800 bit/s | 1.742.808 | 3.485.616 |
| 6.000 bit/s | 2.140.120 | 4.280.240 |

![Zwei Balken zeigen gepackte Daten für eine C60-Seite. Bei 4.800 bit/s sind es rund 1,743 MB, bei 6.000 bit/s rund 2,140 MB.](https://tapebytes.lucasciacca.com/guide-figures/dqpsk-de.webp)

Vergleiche beide Datenraten für dieselbe 30-Minuten-Seite. Ein MB steht im Diagramm für eine Million Byte.

## Wie vergleiche ich die Datenraten auf meinem Deck?

Öffne unter Kodieren den C60-Prototyp und erzeuge eine WAV-Datei aus einer kleinen Datei. Prüfe sie, nimm sie auf Band auf und öffne die Stereoaufzeichnung der Wiedergabe unter Dekodieren.

Wiederhole den Test bei 4.800 und 6.000 bit/s mit denselben Pegeln und Anschlüssen. Vergleiche die Dauer und prüfe die Dateien. Die Software schätzt die Kapazität. Die Bandprobe zeigt, was sich auf deinem Deck wiederherstellen lässt.

## Quellen

- [MathWorks, DQPSK-Modulation](https://www.mathworks.com/help/comm/ref/dqpskmodulatorbaseband.html)
- [Implementierung des DQPSK-Modems in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-modem.js)
- [Kapazität und Reparatur des C60-Prototyps in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [Wiederherstellungstests für den C60-Prototyp](https://github.com/Silverkron/tapebytes/blob/main/tests/turbo.test.mjs)

## Weitere Anleitungen

- [Was ist Reed–Solomon und wie stellt es fehlende Daten wieder her?](https://tapebytes.lucasciacca.com/de/guide/reed-solomon-fehlerkorrektur/)
- [Wie viele Daten passen auf eine C60 oder C90?](https://tapebytes.lucasciacca.com/de/guide/datenkapazitaet-kassette-c60-c90/)
- [Wie FSK und 4-FSK im Kassettenaudio funktionieren](https://tapebytes.lucasciacca.com/de/guide/fsk-und-4fsk-modulation/)
- [Wie die Bandgeschwindigkeit die Wiederherstellung beeinflusst](https://tapebytes.lucasciacca.com/de/guide/bandgeschwindigkeit-wow-flutter/)
- [Kassettenkanäle: Stereodaten, Referenzton und Mono](https://tapebytes.lucasciacca.com/de/guide/stereodaten-referenzton-mono/)
- [Wie TapeBytes Kassettendaten wiederherstellt und prüft](https://tapebytes.lucasciacca.com/de/guide/kopien-crc-reed-solomon/)
- [Was WAV und PCM im Kassettenaudio speichern](https://tapebytes.lucasciacca.com/de/guide/wav-und-pcm-format/)

[Kapazität unter Kodieren schätzen](https://tapebytes.lucasciacca.com/de/encode/)
