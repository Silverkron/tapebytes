<!-- Language: de -->

Source: https://tapebytes.lucasciacca.com/de/guide/kopien-crc-reed-solomon/

Wie TapeBytes Kassettendaten wiederherstellt und prüft — TapeBytes

Erfahre, wann eine zweite Kopie hilft, wie TapeBytes Dateien prüft und wann Reed–Solomon fehlende Blöcke ersetzt.

[Technische Anleitungen](https://tapebytes.lucasciacca.com/de/guide/)

# Wie TapeBytes Kassettendaten wiederherstellt und prüft

Du hast zwei Kopien aufgenommen und der Zähler zeigt 115 von 116. Er zählt verschiedene Stücke. So prüft TapeBytes die Blöcke und schließt fehlende Stellen.

## Auf dieser Seite

- [Was zählt TapeBytes beim Wiederherstellen?](https://tapebytes.lucasciacca.com/de/guide/kopien-crc-reed-solomon/#section-1)
- [Wie entscheidet TapeBytes, ob eine Kopie lesbar ist?](https://tapebytes.lucasciacca.com/de/guide/kopien-crc-reed-solomon/#section-2)
- [Wie prüft TapeBytes die ganze Datei?](https://tapebytes.lucasciacca.com/de/guide/kopien-crc-reed-solomon/#section-3)
- [Wann hilft eine zusätzliche Kopie?](https://tapebytes.lucasciacca.com/de/guide/kopien-crc-reed-solomon/#section-4)
- [Wie baut der Prototyp einen fehlenden Block wieder auf?](https://tapebytes.lucasciacca.com/de/guide/kopien-crc-reed-solomon/#section-5)
- [Wie vergleiche ich die Ergebnisse auf meinem Deck?](https://tapebytes.lucasciacca.com/de/guide/kopien-crc-reed-solomon/#section-6)

## Was zählt TapeBytes beim Wiederherstellen?

TapeBytes unterteilt das Archiv in nummerierte Blöcke. Der Zähler steigt, sobald es einen gültigen Block für eine bislang leere Position findet. Zwei Kopien desselben Blocks füllen eine Position.

Bei 115 von 116 fehlt noch ein Block. Du brauchst eine lesbare Kopie genau dieses Stücks oder genug Informationen, um es bei einem dafür geeigneten Format wiederherzustellen.

![In der ersten Kopie sind A und C lesbar, in der zweiten A und B. Das Ergebnis enthält A, B und C je einmal.](https://tapebytes.lucasciacca.com/guide-figures/missing-block-de.webp)

Zähle die Spalten. Die zweite Kopie ergänzt Block B. Das bereits gültige A wird nur einmal gezählt.

## Wie entscheidet TapeBytes, ob eine Kopie lesbar ist?

Beim Kodieren berechnet TapeBytes mit CRC32 einen Prüfwert für jeden Block. Beim Lesen berechnet es ihn erneut und vergleicht ihn mit dem aufgezeichneten Wert.

Wenn die Werte abweichen, verwirft TapeBytes die Lesung. Bei Standard-FSK kann eine spätere gültige Kopie diesen Block liefern.

## Wie prüft TapeBytes die ganze Datei?

Sobald alle Blöcke da sind, prüft TapeBytes das zusammengesetzte Archiv. Dann berechnet es pro Datei mit SHA-256 einen Fingerabdruck des Inhalts und vergleicht ihn mit dem beim Kodieren gespeicherten Wert.

Nach erfolgreicher Prüfung kannst du die Datei herunterladen. Wenn du das Original hast, kannst du beide Dateien zusätzlich Byte für Byte vergleichen.

## Wann hilft eine zusätzliche Kopie?

Bei Standard-FSK nimmt TapeBytes die gleichen Blöcke noch einmal auf. Ist Block A in der ersten Kopie beschädigt, kann TapeBytes Block A aus der späteren Kopie verwenden, sofern er die Prüfung besteht.

Bei Stereodaten liegen die beiden Kopien auf unterschiedlichen Kanälen und zu unterschiedlichen Zeiten. Das kostet Bandzeit und gibt dir eine weitere Chance, den Block zu lesen.

## Wie baut der Prototyp einen fehlenden Block wieder auf?

Der DQPSK-Prototyp erzeugt mit Reed–Solomon zusätzliche Reparaturblöcke. Darin stehen aus den Datenblöcken berechnete Werte, die das Diagramm als Parität bezeichnet.

Eine volle Gruppe hat 64 Daten- und acht Reparaturblöcke. Im Diagramm kommen 60 Datenblöcke und die acht Reparaturblöcke an. Damit lassen sich die vier fehlenden Datenblöcke rekonstruieren. Die Grenze gilt pro Gruppe.

| Fehlende Datenblöcke | Gültige Reparaturblöcke | Ergebnis für diese Gruppe |
| --- | --- | --- |
| 0 | 0 bis 8 | Die ursprünglichen Blöcke reichen aus |
| 5 | Mindestens 5 | Die fünf Blöcke lassen sich wiederherstellen |
| 5 | 4 | Ein gültiger Reparaturblock fehlt |
| 9 | 8 | Der Verlust überschreitet die Reparaturgrenze |

![FSK wählt eine gültige Kopie. Im DQPSK-Beispiel gewinnt Reed–Solomon vier Blöcke aus Reparaturdaten zurück.](https://tapebytes.lucasciacca.com/guide-figures/redundancy-de.webp)

Oben liest TapeBytes die zweite Kopie von Block A. Unten stellt es vier Datenblöcke aus den verfügbaren Reparaturblöcken wieder her.

## Wie vergleiche ich die Ergebnisse auf meinem Deck?

Nimm dieselbe kleine Datei mit einer und mit zwei Kopien auf. Behalte Profil und Anschlüsse bei. Vergleiche die Bandzeit, die Anzahl verschiedener wiederhergestellter Blöcke und die Dateiprüfung.

Für den Prototyp verwende dessen eigene WAV-Datei. Durch seine Reparaturdaten verhält sich dieses Format bei Signalausfällen anders.

## Quellen

- [NIST FIPS 180-4, SHA-256](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)
- [IETF RFC 5510, Fehlerkorrektur nach Reed–Solomon](https://datatracker.ietf.org/doc/html/rfc5510)
- [TapeBytes-Code für FSK-Kodierung und Blockverarbeitung](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Kapazität und Reparatur des C60-Prototyps in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)

## Weitere Anleitungen

- [Was ist Reed–Solomon und wie stellt es fehlende Daten wieder her?](https://tapebytes.lucasciacca.com/de/guide/reed-solomon-fehlerkorrektur/)
- [Wie du Dateien aus einer Kassetten-WAV wiederherstellst](https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/)
- [Kassettenkanäle: Stereodaten, Referenzton und Mono](https://tapebytes.lucasciacca.com/de/guide/stereodaten-referenzton-mono/)
- [Wie die Bandgeschwindigkeit die Wiederherstellung beeinflusst](https://tapebytes.lucasciacca.com/de/guide/bandgeschwindigkeit-wow-flutter/)
- [Wie der C60-Prototyp mit Stereo-DQPSK funktioniert](https://tapebytes.lucasciacca.com/de/guide/c60-prototyp-dqpsk-stereo/)

[Kapazität unter Kodieren schätzen](https://tapebytes.lucasciacca.com/de/encode/)
