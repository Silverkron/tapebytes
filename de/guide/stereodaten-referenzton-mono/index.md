<!-- Language: de -->

Source: https://tapebytes.lucasciacca.com/de/guide/stereodaten-referenzton-mono/

Kassettenkanäle: Stereodaten, Referenzton und Mono — TapeBytes

Sieh, was auf den Kanälen liegt und wie du eine geplante Pause von einem Anschlussproblem unterscheidest.

[Technische Anleitungen](https://tapebytes.lucasciacca.com/de/guide/)

# Kassettenkanäle: Stereodaten, Referenzton und Mono

Ein stiller Kanal kann zur WAV-Datei gehören oder auf einen Anschlussfehler hinweisen. So sendet TapeBytes links und rechts, und so erkennst du den Unterschied.

## Auf dieser Seite

- [Was liegt links und rechts?](https://tapebytes.lucasciacca.com/de/guide/stereodaten-referenzton-mono/#section-1)
- [Wie prüfe ich die Anschlüsse am Deck?](https://tapebytes.lucasciacca.com/de/guide/stereodaten-referenzton-mono/#section-2)
- [Wie verteilen sich die Kopien?](https://tapebytes.lucasciacca.com/de/guide/stereodaten-referenzton-mono/#section-3)
- [Wann nutzt TapeBytes beide Kanäle besser?](https://tapebytes.lucasciacca.com/de/guide/stereodaten-referenzton-mono/#section-4)
- [Wie erkenne ich, ob die Stille ein Fehler ist?](https://tapebytes.lucasciacca.com/de/guide/stereodaten-referenzton-mono/#section-5)

## Was liegt links und rechts?

Bei Mono verwendet TapeBytes einen Audiokanal für Daten. Bei Stereo mit Referenz überträgt links die Dateien. Rechts hilft ein Dauerton mit 3.000 Hz, die Bandgeschwindigkeit zu verfolgen.

Bei Stereodaten tragen beide Kanäle Dateien. TapeBytes teilt sie in nummerierte Blöcke und kann unterschiedliche Blöcke gleichzeitig senden.

| Modus | Linker Kanal | Rechter Kanal | Wann sinnvoll |
| --- | --- | --- | --- |
| Stereo mit Referenzton | Daten | Dauerton mit 3.000 Hz | Änderungen der Bandgeschwindigkeit verfolgen |
| Stereodaten | Datenblöcke | Andere Blöcke desselben Archivs | Beide Spuren für Daten nutzen |
| Mono | Ein Datenstrom | Kein zweiter Datenstrom | Einen Audiokanal verwenden |

## Wie prüfe ich die Anschlüsse am Deck?

Verbinde zum Aufnehmen den Line-Ausgang des Computers mit dem Eingang am Deck. Zur Aufzeichnung der Bandwiedergabe geht es vom Ausgang des Decks auf einen Stereoeingang oder zwei getrennte Eingänge. Auch eine Stereobuchse kann ein Monosignal liefern.

Vergleiche beide aufgezeichneten Spuren oder die beiden Anzeigen. Beim Mithören unter Dekodieren hörst du links. Wenn du nur rechts testen willst, exportiere den rechten Kanal zuerst als Mono-WAV.

![Zum Aufnehmen geht der Line-Ausgang des Computers zum Eingang am Deck. Beim Aufzeichnen der Wiedergabe geht es vom Deck zum Computer. Die Kanäle bleiben getrennt.](https://tapebytes.lucasciacca.com/guide-figures/stereo-connections-de.webp)

Folge den Pfeilen des jeweiligen Vorgangs. Die Signalrichtung kehrt sich bei der Aufzeichnung um. Links bleibt links und rechts bleibt rechts.

## Wie verteilen sich die Kopien?

Mit einer Kopie können A und B gleichzeitig auf verschiedenen Kanälen liegen. Bleibt der letzte Block C allein, ist ein Kanal in diesem Intervall still.

Mit zwei Kopien bei Stereodaten erscheint jeder Block zu einem anderen Zeitpunkt auf dem anderen Kanal erneut. Wenn rechts der Referenzton läuft, bleiben sämtliche Datenkopien links.

## Wann nutzt TapeBytes beide Kanäle besser?

Bei drei ähnlich langen Schlussblöcken und zwei Kopien kann TapeBytes drei Paare bilden. Im Diagramm bezeichnet TVBLK004 die frühere Anordnung und TVBLK005 die gekreuzte. A₁ und A₂ sind Kopien von A.

Im Beispiel sinkt die Dauer von 30,70 auf 25,90 Sekunden. Endet ein Block früher als sein Partner, kann sein Kanal bis zum nächsten Paar trotzdem still sein.

| Intervall | Links | Rechts |
| --- | --- | --- |
| 1 | A₁ | B₁ |
| 2 | B₂ | C₁ |
| 3 | C₂ | A₂ |

![Zwei Stereoverteilungen derselben drei Blöcke. Die alte Anordnung dauert 30,70 Sekunden, die gekreuzte 25,90 Sekunden.](https://tapebytes.lucasciacca.com/guide-figures/stereo-de.webp)

Folge einer Farbe über beide Spuren, um die zwei Kopien eines Blocks zu finden. Vergleiche die Zeitangaben der Anordnungen.

## Wie erkenne ich, ob die Stille ein Fehler ist?

Vergleiche die ursprüngliche WAV-Datei mit der Aufzeichnung. Ist die Pause schon im Original, kann sie zur Blockanordnung gehören. Tritt sie nur in der Aufzeichnung auf, prüfe die Anschlüsse und ob das Interface zwei getrennte Kanäle liefert.

Teste mit einer kleinen Datei im gewünschten Modus, bevor du eine ganze Seite bespielst.

## Quellen

- [Audacity-Handbuch zur Aufnahme von USB-Quellen](https://manual.audacityteam.org/man/recording_with_usb_turntables.html)
- [TapeBytes-Code für FSK-Kodierung und Blockverarbeitung](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Audiomodi und Kapazität in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/docs/audio-modes.md)

## Weitere Anleitungen

- [Wie die Bandgeschwindigkeit die Wiederherstellung beeinflusst](https://tapebytes.lucasciacca.com/de/guide/bandgeschwindigkeit-wow-flutter/)
- [Wie viele Daten passen auf eine C60 oder C90?](https://tapebytes.lucasciacca.com/de/guide/datenkapazitaet-kassette-c60-c90/)
- [Wie du Dateien aus einer Kassetten-WAV wiederherstellst](https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/)
- [Wie TapeBytes Kassettendaten wiederherstellt und prüft](https://tapebytes.lucasciacca.com/de/guide/kopien-crc-reed-solomon/)

[Kapazität unter Kodieren schätzen](https://tapebytes.lucasciacca.com/de/encode/)
