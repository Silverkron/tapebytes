<!-- Language: de -->

Source: https://tapebytes.lucasciacca.com/de/guide/bandgeschwindigkeit-wow-flutter/

Wie die Bandgeschwindigkeit die Wiederherstellung beeinflusst — TapeBytes

Sieh, wie eine kleine Geschwindigkeitsabweichung die Datentöne verschiebt und wie TapeBytes die Leseposition korrigiert.

[Technische Anleitungen](https://tapebytes.lucasciacca.com/de/guide/)

# Wie die Bandgeschwindigkeit die Wiederherstellung beeinflusst

Dein Deck spielt das Band etwas schneller ab als erwartet. Beim Hören fällt es kaum auf, doch TapeBytes kann dadurch den nächsten Ton lesen. So findet es wieder den Rhythmus.

## Auf dieser Seite

- [Was ändert sich, wenn das Band schneller läuft?](https://tapebytes.lucasciacca.com/de/guide/bandgeschwindigkeit-wow-flutter/#section-1)
- [Wie können 0,06 % die Lesung um fast fünf Töne verschieben?](https://tapebytes.lucasciacca.com/de/guide/bandgeschwindigkeit-wow-flutter/#section-2)
- [Was misst der Referenzton?](https://tapebytes.lucasciacca.com/de/guide/bandgeschwindigkeit-wow-flutter/#section-3)
- [Wie richtet TapeBytes die Lesung ohne Dauerton neu aus?](https://tapebytes.lucasciacca.com/de/guide/bandgeschwindigkeit-wow-flutter/#section-4)
- [Woran erkenne ich eine erfolgreiche Wiederherstellung?](https://tapebytes.lucasciacca.com/de/guide/bandgeschwindigkeit-wow-flutter/#section-5)
- [Wie unterscheide ich Tempo, Übersteuerung und Signalaussetzer?](https://tapebytes.lucasciacca.com/de/guide/bandgeschwindigkeit-wow-flutter/#section-6)

## Was ändert sich, wenn das Band schneller läuft?

Die Töne werden höher und die Intervalle kürzer. Ein Referenzton mit 3.000 Hz kann bei 0,06 % schnellerer Wiedergabe als 3.001,8 Hz ankommen.

Die Geschwindigkeit kann auch im Lauf der Wiedergabe schwanken. Langsame Schwankungen heißen Wow, schnelle Flutter. Sowohl die mittlere Abweichung als auch diese örtlichen Änderungen können beim Lesen eine Rolle spielen.

## Wie können 0,06 % die Lesung um fast fünf Töne verschieben?

Bei binärer FSK trägt jedes Tonintervall, das Symbol, ein Bit. Bei 1.200 bit/s dauert es etwa 0,83 ms. Ein Datenblock mit 1.024 Byte braucht allein für die Daten rund 6,83 Sekunden.

Läuft das Band 0,06 % schneller, kommen die letzten Töne rund 4,1 ms früher an. Das sind bei unverändertem Leserhythmus fast fünf Symbole. Rechne 6,83 Sekunden × 0,0006 und wandle das Ergebnis in Millisekunden um.

![Eine konstante Abweichung von 0,06 % summiert sich in 6,83 Sekunden eines FSK-Blocks auf 4,10 ms, fast fünf Symbole.](https://tapebytes.lucasciacca.com/guide-figures/timing-de.webp)

Die Linie steigt, weil sich der Versatz summiert. Vergleiche am Blockende die Höhe mit der gestrichelten Linie für ein Symbol.

## Was misst der Referenzton?

Der Startton hilft, die mittlere Abweichung zu schätzen. Ein durchgehender Referenzton mit 3.000 Hz rechts, neben den Daten links, gibt TapeBytes auch während der Wiedergabe einen Anhaltspunkt für Tempoänderungen.

Halte für diese Korrektur beide Kanäle getrennt. Bei Stereodaten tragen beide Kanäle Daten und TapeBytes sucht den Rhythmus in diesen Tönen.

## Wie richtet TapeBytes die Lesung ohne Dauerton neu aus?

Fehlt ein Block, analysiert TapeBytes die Datentöne erneut. Es verschiebt die Leseintervalle leicht und sucht Stellen, an denen ein Ton deutlich erkennbar ist.

Die neuen Daten müssen zum gespeicherten Blockprüfwert CRC passen. Ist der Ton an einer Stelle verschwunden, kann die Verschiebung die Lücke nicht unbedingt beheben.

![Bei 0, 1, 0 reicht das verspätete Lesefenster bis in den nächsten Ton. Das korrigierte Fenster liegt innerhalb des mittleren Tons.](https://tapebytes.lucasciacca.com/guide-figures/timing-windows-de.webp)

Alle drei Töne liegen auf dem Band. Verschiebt TapeBytes das Fenster zurück, kann es den mittleren Ton einzeln lesen.

## Woran erkenne ich eine erfolgreiche Wiederherstellung?

In einem Entwicklungstest fand die erste Lesung 115 von 116 verschiedenen Blöcken, obwohl zwei Kopien vorlagen. Eine Suche kurz vor und nach der erwarteten Stelle ergab eine gültige Lesung des letzten Blocks.

Das vollständige Archiv bestand in dieser Aufzeichnung die Prüfung. Verfolge die Versuche mit dem Blockzähler und prüfe zum Schluss die wiederhergestellte Datei.

## Wie unterscheide ich Tempo, Übersteuerung und Signalaussetzer?

Vergleiche die ursprüngliche WAV-Datei und die Aufzeichnung. Ein verschobener Referenzton deutet auf ein anderes Tempo hin. Abgeflachte Spitzen können durch Übersteuerung entstehen, ein plötzlicher Pegelabfall durch einen Aussetzer.

Wenn die erzeugte WAV-Datei funktioniert, versuche eine weitere Aufzeichnung mit getrennten Kanälen und einem Pegel, der die Spitzen unverändert lässt. Bewahre die Aufzeichnungen zum Vergleich auf.

![Derselbe Ton unverändert, mit abgeflachten Spitzen durch Übersteuerung und mit einer Stelle ohne Signal.](https://tapebytes.lucasciacca.com/guide-figures/signal-damage-de.webp)

Vergleiche das Original mit beiden Fehlern. Übersteuerung flacht die Spitzen ab. Bei einem Aussetzer fehlt ein Abschnitt der Schwingung.

## Quellen

- [Audio Precision, Messung von Wow und Flutter](https://www.audioprecision.com/fileadmin-ap/technical-library/AP-8211.0043_ATS1-A_Users_Manual.pdf#page=100)
- [GNU Radio, Symbolsynchronisation](https://wiki.gnuradio.org/index.php/Symbol_Sync)
- [Dire Wolf, AFSK-Demodulator](https://github.com/wb2osz/direwolf/blob/master/src/demod_afsk.c)
- [Ausrichtung der FSK-Töne in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/fsk-timing.js)

## Weitere Anleitungen

- [Wie du Dateien aus einer Kassetten-WAV wiederherstellst](https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/)
- [Wie FSK und 4-FSK im Kassettenaudio funktionieren](https://tapebytes.lucasciacca.com/de/guide/fsk-und-4fsk-modulation/)
- [Kassettenkanäle: Stereodaten, Referenzton und Mono](https://tapebytes.lucasciacca.com/de/guide/stereodaten-referenzton-mono/)
- [Wie TapeBytes Kassettendaten wiederherstellt und prüft](https://tapebytes.lucasciacca.com/de/guide/kopien-crc-reed-solomon/)

[Kassettenaudio-Decoder öffnen](https://tapebytes.lucasciacca.com/de/decode/)
