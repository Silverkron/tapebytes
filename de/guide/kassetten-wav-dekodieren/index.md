<!-- Language: de -->

Source: https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/

Wie du Dateien aus einer Kassetten-WAV wiederherstellst — TapeBytes

Probiere die Beispiel-WAV-Datei aus und erfahre, wie TapeBytes die Dateien prüft und fehlende Blöcke meldet.

[Technische Anleitungen](https://tapebytes.lucasciacca.com/de/guide/)

# Wie du Dateien aus einer Kassetten-WAV wiederherstellst

Eine WAV-Datei klingt wie eine Reihe von Pieptönen. Verfolge, wie TapeBytes daraus die Originaldatei gewinnt und was du bei einem unvollständigen Ergebnis prüfen kannst.

## Auf dieser Seite

- [Welche WAV-Datei öffne ich zuerst?](https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/#section-1)
- [Wie findet TapeBytes den Anfang der Daten?](https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/#section-2)
- [Wie werden die Töne wieder zu Bytes?](https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/#section-3)
- [Was bedeuten 115 von 116 Blöcken?](https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/#section-4)
- [Wann kann ich die Datei herunterladen?](https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/#section-5)
- [Was prüfe ich, wenn ein Block fehlt?](https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/#section-6)

## Beispiel überprüfen

[Originaltext herunterladen](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Beispiel-WAV herunterladen](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## Welche WAV-Datei öffne ich zuerst?

Lade die Beispiel-WAV-Datei herunter. Wähle unter Dekodieren den Modus Mono und öffne sie im Tab Aus Datei. Das Ergebnis sollte tapebytes-demo.txt mit 15 Byte sein.

Für einen Bandtest verwende eine Aufzeichnung der Bandwiedergabe. Halte bei Stereo den linken und rechten Kanal getrennt. Rechts können Daten oder ein Referenzton liegen, mit dem TapeBytes die Bandgeschwindigkeit verfolgt.

## Wie findet TapeBytes den Anfang der Daten?

Es sucht ein kurzes Tonmuster, die Präambel, vor jedem nummerierten Stück. Auf diese Präambel folgt der Blockkopf. Er nennt den Block und sagt, wie die folgenden Töne zu lesen sind.

TapeBytes berechnet einen Prüfwert namens CRC. Weicht er vom gespeicherten Wert ab, verwirft es die Lesung. Fehlt ein Blockkopf, können bereits bestätigte Blöcke helfen, den Suchbereich einzugrenzen.

## Wie werden die Töne wieder zu Bytes?

Im Beispiel steht ein tiefer Ton für 0 und ein hoher für 1. TapeBytes erkennt den Ton je Zeitintervall und fasst jeweils acht gelesene Bits zu einem Byte zusammen.

Das Band kann die Intervalle verkürzen oder verlängern. TapeBytes folgt einem Referenzton oder versucht, die Lesung anhand der Datentöne neu auszurichten. Das Ergebnis muss die Blockprüfung bestehen.

## Was bedeuten 115 von 116 Blöcken?

Der Zähler zeigt verschiedene, bereits gefundene Stücke. Block 7 belegt nur eine Position, auch wenn du ihn zweimal aufgenommen hast. Ist eine Kopie beschädigt, kann TapeBytes eine lesbare Kopie derselben Nummer verwenden.

Bei 115 von 116 fehlt noch ein Stück. Eine weitere Kopie eines bereits gültigen Blocks ändert den Zähler nicht.

![In der ersten Kopie sind A und C lesbar, in der zweiten A und B. Das Ergebnis enthält A, B und C je einmal.](https://tapebytes.lucasciacca.com/guide-figures/missing-block-de.webp)

Zähle die Spalten. Die zweite Kopie ergänzt Block B. Das bereits gültige A wird nur einmal gezählt.

## Wann kann ich die Datei herunterladen?

Sind alle Blöcke da, setzt TapeBytes das Archiv zusammen und prüft es. Darin stehen unter anderem die Namen und Größen, anhand derer sich die Dateien trennen lassen.

Dann berechnet TapeBytes mit SHA-256 einen Fingerabdruck des Inhalts und vergleicht ihn mit dem gespeicherten Wert. Nach erfolgreicher Prüfung steht die Datei zum Download bereit. Im Beispiel ist es „TapeBytes demo“ gefolgt von einem Zeilenumbruch.

![Ablauf vom aufgezeichneten Ton über das Finden der Blöcke und die Auswahl einer gültigen Kopie bis zur Dateiprüfung.](https://tapebytes.lucasciacca.com/guide-figures/decode-audio-de.webp)

Folge dem Weg von der Aufzeichnung zur Datei. Der CRC prüft einen Block. Der SHA-256-Fingerabdruck wird nach der Wiederherstellung geprüft.

## Was prüfe ich, wenn ein Block fehlt?

Teste zuerst die erzeugte WAV-Datei und danach die Aufnahme vom Deck. Prüfe, ob die Aufnahme bis zum Ende läuft, die nötigen Kanäle getrennt sind und die Signalspitzen nicht abgeflacht wurden.

Bewahre beide WAV-Dateien zum Vergleich auf. Fehlen bei einer neuen Aufzeichnung dieselben Blöcke, versuche eine kurze Aufnahme mit niedrigerer Datenrate oder einer zusätzlichen Kopie. Vergleiche den Zähler und prüfe die wiederhergestellte Datei.

## Quellen

- [TapeBytes-Code für FSK-Kodierung und Blockverarbeitung](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Ausrichtung der FSK-Töne in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/fsk-timing.js)
- [WAV-Erzeugung und Referenzton in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)
- [GNU Radio, Symbolsynchronisation](https://wiki.gnuradio.org/index.php/Symbol_Sync)

## Weitere Anleitungen

- [Wie TapeBytes eine Datei in Audio für Kassette umwandelt](https://tapebytes.lucasciacca.com/de/guide/dateien-in-kassettenaudio-umwandeln/)
- [Was WAV und PCM im Kassettenaudio speichern](https://tapebytes.lucasciacca.com/de/guide/wav-und-pcm-format/)
- [Wie die Bandgeschwindigkeit die Wiederherstellung beeinflusst](https://tapebytes.lucasciacca.com/de/guide/bandgeschwindigkeit-wow-flutter/)
- [Wie TapeBytes Kassettendaten wiederherstellt und prüft](https://tapebytes.lucasciacca.com/de/guide/kopien-crc-reed-solomon/)

[Kassettenaudio-Decoder öffnen](https://tapebytes.lucasciacca.com/de/decode/)
