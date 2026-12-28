<!-- Language: de -->

Source: https://tapebytes.lucasciacca.com/de/guide/dateien-in-kassettenaudio-umwandeln/

Wie TapeBytes eine Datei in Audio für Kassette umwandelt — TapeBytes

Verfolge eine Textdatei bis zur WAV-Aufnahme und probiere aus, wie du die Originaldatei wiederherstellst.

[Technische Anleitungen](https://tapebytes.lucasciacca.com/de/guide/)

# Wie TapeBytes eine Datei in Audio für Kassette umwandelt

Aus einer Textdatei wird eine WAV-Datei, die wie eine Reihe von Pieptönen klingt. Auf Band tragen diese Töne die Informationen zur Wiederherstellung. Du kannst den Weg auch ohne Kassettendeck ausprobieren.

## Auf dieser Seite

- [Was passiert mit der Originaldatei?](https://tapebytes.lucasciacca.com/de/guide/dateien-in-kassettenaudio-umwandeln/#section-1)
- [Warum teilt TapeBytes das Archiv in nummerierte Blöcke?](https://tapebytes.lucasciacca.com/de/guide/dateien-in-kassettenaudio-umwandeln/#section-2)
- [Wie werden eine 0 und eine 1 zu Tönen?](https://tapebytes.lucasciacca.com/de/guide/dateien-in-kassettenaudio-umwandeln/#section-3)
- [Was ändert sich mit zwei Kopien?](https://tapebytes.lucasciacca.com/de/guide/dateien-in-kassettenaudio-umwandeln/#section-4)
- [Warum ergeben 15 Byte vier Sekunden WAV?](https://tapebytes.lucasciacca.com/de/guide/dateien-in-kassettenaudio-umwandeln/#section-5)
- [Wie prüfe ich die Wiederherstellung?](https://tapebytes.lucasciacca.com/de/guide/dateien-in-kassettenaudio-umwandeln/#section-6)

## Beispiel überprüfen

[Originaltext herunterladen](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Beispiel-WAV herunterladen](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## Was passiert mit der Originaldatei?

Die Beispieldatei tapebytes-demo.txt enthält „TapeBytes demo“ und einen Zeilenumbruch. Das sind 15 Byte. Ein Byte besteht aus acht Bits, die jeweils 0 oder 1 sind. Hier belegt jedes Zeichen einschließlich Leerzeichen und Zeilenumbruch ein Byte.

TapeBytes speichert Inhalt, Name und Größe zusammen, damit es die Datei später zurückgeben kann. Dieses Paket heißt Archiv. Es umfasst 156 Byte, davon 15 für den ursprünglichen Text.

## Warum teilt TapeBytes das Archiv in nummerierte Blöcke?

Wenn eine beschädigte Bandstelle unlesbar ist, hilft die Nummer dabei, das fehlende Stück zu erkennen. TapeBytes teilt das Archiv in Blöcke mit bis zu 1.024 Byte. Das Beispiel passt in einen Block.

Ein kurzes Tonmuster markiert den Anfang. Der Blockkopf nennt die Nummer und sagt, wie die Töne zu lesen sind. Beim Lesen berechnet TapeBytes einen Prüfwert namens CRC32 erneut. Stimmen die Werte nicht überein, verwirft es den Block.

![Bei einem vollen Block dauert der Anfang 1,223 Sekunden. Die 1.024 Datenbytes belegen 3,413 Sekunden.](https://tapebytes.lucasciacca.com/guide-figures/block-anatomy-de.webp)

Der violette Abschnitt ist auch für einen kürzeren Block nötig. Blau zeigt die Daten eines vollen Blocks bei 2.400 bit/s.

## Wie werden eine 0 und eine 1 zu Tönen?

Im Beispiel steht ein Ton mit 1.200 Hz für 0 und einer mit 2.400 Hz für 1. Aus 0, 1, 0 wird somit tief, hoch, tief. Jeder Ton belegt ein kurzes Leseintervall.

Das Wechseln der Tonfrequenz zur Datenübertragung heißt Frequenzumtastung (FSK). Hertz beschreibt die Tonfrequenz. 1.200 Bit pro Sekunde beschreibt dagegen, wie schnell die Daten in diesem Signalabschnitt übertragen werden.

![Drei gleich lange Intervalle für 0, 1, 0. Außen liegt je eine Schwingung und in der Mitte liegen zwei.](https://tapebytes.lucasciacca.com/guide-figures/binary-tones-de.webp)

Lies von links nach rechts. Der mittlere Ton schwingt in derselben Zeit zweimal, in der der tiefere Ton einmal schwingt.

## Was ändert sich mit zwei Kopien?

Die Beispiel-WAV-Datei verwendet einen Audiokanal (Mono) und sendet den Block einmal. Mit zwei Kopien kann TapeBytes die zweite verwenden, wenn die erste beschädigt ist und die zweite die Prüfung besteht. Dafür braucht die Aufnahme mehr Zeit.

Im Modus Stereodaten kann TapeBytes links und rechts gleichzeitig verschiedene Blöcke senden. Kabel und Deck müssen die beiden Kanäle getrennt halten.

## Warum ergeben 15 Byte vier Sekunden WAV?

Eine WAV-Datei enthält die Werte, die ein Player zum Wiedergeben des Tons benötigt. Ein solcher Abtastwert beschreibt den Signalpegel zu einem bestimmten Zeitpunkt. TapeBytes speichert 48.000 Werte pro Sekunde (48 kHz), mit 16 Bit je Wert. Diese Darstellung heißt PCM.

Die WAV-Datei speichert das ganze Signal vom Startton über den Blockkopf bis zu den Datentönen. Spiele die WAV-Datei bis zum Ende über den Line-Eingang des Kassettendecks ab.

![Sechs Schritte vom Text mit 15 Byte über das Archiv mit 156 Byte, einen Block, Töne und Abtastwerte zur vier Sekunden langen Mono-WAV-Datei.](https://tapebytes.lucasciacca.com/guide-figures/encode-audio-de.webp)

Folge den Pfeilen vom Originaltext aus. Die ersten Zahlen sind Größen in Byte. Das letzte Feld zeigt die Audiodauer.

## Wie prüfe ich die Wiederherstellung?

Lade die Beispiel-WAV-Datei herunter. Wähle unter Dekodieren den Modus Mono, öffne den Tab Aus Datei und wähle die WAV-Datei aus. TapeBytes liest die Töne, baut das Archiv auf und prüft die Datei vor dem Download.

Das Ergebnis muss tapebytes-demo.txt heißen und „TapeBytes demo“ mit einem Zeilenumbruch enthalten. Für einen Decktest nimm die WAV-Datei auf Band auf, zeichne die Wiedergabe auf und wiederhole die Prüfung mit dieser Aufnahme.

## Quellen

- [TapeBytes-Code für FSK-Kodierung und Blockverarbeitung](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [WAV-Erzeugung und Referenzton in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)
- [Microchip TB3350, FSK-Modulation und -Demodulation](https://ww1.microchip.com/downloads/aemDocuments/documents/MCU08/ApplicationNotes/ApplicationNotes/TB3350-Freq-shitKeyModDemodulation-TCPeriph-AVR-EB-DS90003350.pdf)

## Weitere Anleitungen

- [Was WAV und PCM im Kassettenaudio speichern](https://tapebytes.lucasciacca.com/de/guide/wav-und-pcm-format/)
- [Wie FSK und 4-FSK im Kassettenaudio funktionieren](https://tapebytes.lucasciacca.com/de/guide/fsk-und-4fsk-modulation/)
- [Wie viele Daten passen auf eine C60 oder C90?](https://tapebytes.lucasciacca.com/de/guide/datenkapazitaet-kassette-c60-c90/)
- [Wie du Dateien aus einer Kassetten-WAV wiederherstellst](https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/)

[Kapazität unter Kodieren schätzen](https://tapebytes.lucasciacca.com/de/encode/)
