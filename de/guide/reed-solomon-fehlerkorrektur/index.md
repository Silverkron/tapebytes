<!-- Language: de -->

Source: https://tapebytes.lucasciacca.com/de/guide/reed-solomon-fehlerkorrektur/

Was ist Reed–Solomon und wie stellt es fehlende Daten wieder her? — TapeBytes

Eine Einführung in die Reed–Solomon-Fehlerkorrektur mit Diagrammen, Beispielen aus Netzwerken, QR-Codes und Band sowie Bibliotheken.

[Technische Anleitungen](https://tapebytes.lucasciacca.com/de/guide/)

# Was ist Reed–Solomon und wie stellt es fehlende Daten wieder her?

Am 24. Januar 1986 flog Voyager 2 an Uranus vorbei. Als das Funksignal die Antennen auf der Erde erreichte, waren seit dem Senden rund zwei Stunden und 45 Minuten vergangen. Das schwache Signal trug die Bilder des Planeten, Zahl für Zahl. Wenn ein Teil der Daten beschädigt ankam, hätten eine Anfrage und die erneute Übertragung weitere fünfeinhalb Stunden Signallaufzeit gekostet. Das Missionsteam hatte ein Verfahren vorbereitet, um die Daten auf der Erde zu reparieren. Es hieß Reed–Solomon.

## Auf dieser Seite

- [Wie lässt sich eine Nachricht ohne erneutes Senden wiederherstellen?](https://tapebytes.lucasciacca.com/de/guide/reed-solomon-fehlerkorrektur/#section-1)
- [Wie lassen sich Werte ohne ihre Kopien wiederherstellen?](https://tapebytes.lucasciacca.com/de/guide/reed-solomon-fehlerkorrektur/#section-2)
- [Was unterscheidet einen fehlenden von einem falschen Wert?](https://tapebytes.lucasciacca.com/de/guide/reed-solomon-fehlerkorrektur/#section-3)
- [Was leistet der Prüfwert und was leistet der Reparaturcode?](https://tapebytes.lucasciacca.com/de/guide/reed-solomon-fehlerkorrektur/#section-4)
- [Wo wird das genutzt und was kostet der Schutz?](https://tapebytes.lucasciacca.com/de/guide/reed-solomon-fehlerkorrektur/#section-5)
- [Wie setzt TapeBytes das bei Kassetten ein?](https://tapebytes.lucasciacca.com/de/guide/reed-solomon-fehlerkorrektur/#section-6)
- [Welche Bibliothek passt zu deinem Projekt?](https://tapebytes.lucasciacca.com/de/guide/reed-solomon-fehlerkorrektur/#section-7)

## Wie lässt sich eine Nachricht ohne erneutes Senden wiederherstellen?

Das Problem war älter als Voyager. In den 1950er-Jahren arbeiteten Irving Reed und Gustave Solomon am Lincoln Laboratory daran, Radardaten über gestörte Verbindungen zuverlässig zu übertragen. Ein Verfahren war, dieselbe Nachricht mehrfach zu senden und für jede Stelle den häufigsten Wert zu übernehmen. Jede Wiederholung belegte die Verbindung, und auch der häufigste Wert konnte falsch sein. 1960 veröffentlichten die beiden eine andere Idee: Zusatzinformationen aus den Originaldaten berechnen und zusammen mit der Nachricht senden, damit der Empfänger sie reparieren kann.

Stell dir dazu vor, du sendest die Helligkeit zweier Bildpunkte. Der erste hat den Wert 1, der zweite 3. Du fügst vor dem Senden eine dritte Zahl hinzu, ihre Summe: 4. Der erste Wert und die Summe kommen an. Der zweite fehlt, aber der Empfänger rechnet 4 − 1 und erhält aus den vorhandenen Angaben wieder 3.

Lass nun beide Originalwerte weg. Übrig bleibt die 4, und die kann aus 1 + 3 ebenso wie aus 2 + 2 entstanden sein. Um die richtige Antwort zu finden, braucht der Empfänger einen zweiten Hinweis, der etwas anderes über dieselben Daten verrät. Diese berechneten Zusatzwerte heißen Paritätswerte. Im nächsten Beispiel genügen zwei Paritätswerte, um beide Originale zurückzugewinnen.

![Der erste Empfang dauert zwei Stunden und 45 Minuten. Bei einer hypothetischen Wiederholung brauchen Anfrage und Antwort weitere fünfeinhalb Stunden.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-resend-de.webp)

Vergleiche den ersten Weg mit den beiden zusätzlichen Wegen. Sind genug Reparaturdaten vorhanden, kann die Bodenstation die Lücke schließen, ohne auf ein weiteres Signal zu warten.

## Wie lassen sich Werte ohne ihre Kopien wiederherstellen?

Trage den Index waagerecht und den Wert senkrecht ab. Die Originaldaten ergeben die Punkte (0, 1) und (1, 3). Ziehe eine Gerade durch beide und verlängere sie zu den Positionen 2 und 3. So erhältst du die Reparaturwerte 5 und 7.

Stell dir nun vor, dass nur (2, 5) und (3, 7) ankommen. Ziehe die Gerade durch diese Punkte und lies ihre Höhe an den Positionen 0 und 1 ab. Du bekommst 1 und 3 zurück. Die Beziehung zwischen den Punkten bewahrt die Information, obwohl beide Originale fehlen.

Die Zeichnung veranschaulicht das Prinzip mit einer Geraden. Reed–Solomon rechnet in einem endlichen Körper, einer begrenzten Menge von Werten mit festgelegten Rechenregeln. Mit Polynomen lässt sich die Idee auf mehr Punkte erweitern. Solche Formeln können neben Geraden auch Kurven beschreiben.

![Links bestimmen die Originalwerte 1 und 3 die Reparaturwerte 5 und 7. Rechts bestimmen 5 und 7 die Gerade und damit die Originalwerte.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-de.webp)

Lies rechts die Höhe der Geraden an den Positionen 0 und 1 ab. Die beiden Reparaturpunkte genügen, um 1 und 3 zurückzugewinnen.

## Was unterscheidet einen fehlenden von einem falschen Wert?

Kennt der Empfänger die unlesbare Position, spricht man von einer Auslöschung. Kommt anstelle der 3 eine scheinbar normale 6 an, liegt ein Fehler an unbekannter Position vor. Der Decoder muss die Stelle und den richtigen Wert finden.

Mit zwei Paritätswerten kann ein Decoder, der beide Fälle unterstützt, zwei Auslöschungen oder einen Fehler an unbekannter Position korrigieren. Im gleichen Block verbraucht ein solcher Fehler zwei Einheiten der Redundanz, eine Auslöschung nur eine. Manche Bibliotheken verlangen, dass die fehlenden Positionen bereits markiert sind.

![Gesendet wird 1, 3, 5, 7. Eine Zeile zeigt zwei Lücken. Eine andere zeigt eine hervorgehobene 6 anstelle der 3.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-loss-de.webp)

In beiden Fällen stehen zwei Paritätswerte zur Verfügung. In der Zeile mit Auslöschungen sind die Lücken bekannt. In der letzten Zeile zeigt die Farbe dir die falsche 6. Der Empfänger muss sie erst finden.

## Was leistet der Prüfwert und was leistet der Reparaturcode?

Ein System kann jedem Stück einen Prüfwert wie einen CRC beifügen. Die Empfangsseite berechnet ihn aus den angekommenen Daten erneut. Scheitert die Prüfung und ist der Index bekannt, kann das Stück als Auslöschung behandelt werden.

Die Parität liefert die Angaben zur Wiederherstellung. Sie bereits beim Senden beizufügen ist ein Beispiel für Vorwärtsfehlerkorrektur, auf Englisch forward error correction (FEC). Wenn genug gültige Stücke ankommen, kann der Empfänger die Gruppe ohne erneutes Senden vervollständigen.

## Wo wird das genutzt und was kostet der Schutz?

In einem Netzwerk mit mehreren Empfängern kann Parität verlorene Pakete ersetzen. In einem verteilten Speicher können damit Stücke einer nicht verfügbaren Festplatte wiederhergestellt werden. In QR-Codes hilft sie, falsch gelesene Daten zu korrigieren.

Schutz kostet Platz, Bandbreite oder Zeit. Vier Datenstücke und zwei Reparaturstücke ergeben sechs zu speichernde oder zu sendende Stücke, also 50 % mehr. In einem langen Datenstrom gilt die Reparaturgrenze für jede Gruppe getrennt.

## Wie setzt TapeBytes das bei Kassetten ein?

Der C60-Prototyp im DQPSK-Modus gruppiert bis zu 64 Datenblöcke und ergänzt je Gruppe acht Reparaturblöcke. Bei einer vollen Gruppe können 60 gültige Datenblöcke und mindestens vier gültige Reparaturblöcke die vier fehlenden Blöcke ersetzen.

Fehlen neun Datenblöcke, bleibt die Gruppe selbst mit allen acht Reparaturblöcken unvollständig. Bei einer vollen Gruppe erhöhen die acht Reparaturblöcke die Datenblockzahl um 12,5 %. Synchronisierungssignale brauchen zusätzliche Bandzeit. Bei Standard-FSK verwendet TapeBytes lesbare Blöcke aus aufgezeichneten Kopien.

## Welche Bibliothek passt zu deinem Projekt?

Beginne bei den Daten auf der Empfangsseite. Erkennt das Format oder eine zusätzliche Prüfung, welche Stücke fehlen, suche nach einer Bibliothek für Auslöschungen. Können falsche Werte unauffällig ankommen, brauchst du auch die Korrektur von Fehlern an unbekannten Positionen.

Die Links führen zu den Projekten oder der Dokumentation ihrer Betreuer. Prüfe vor dem Kombinieren von Bibliotheken die Parameter, die Reihenfolge von Daten und Parität sowie die Darstellung der Stücke.

| Sprache oder Laufzeit | Projekt | Unterstützte Funktionen |
| --- | --- | --- |
| Java | [Backblaze JavaReedSolomon](https://github.com/Backblaze/JavaReedSolomon) | decodeMissing stellt als fehlend markierte Stücke wieder her. |
| JavaScript / TypeScript | [reed-solomon-erasure.wasm](https://github.com/autonomys/reed-solomon-erasure.wasm) | Wiederherstellung von Auslöschungen per WebAssembly in Node.js und Browsern. |
| Python | [reedsolo](https://pypi.org/project/reedsolo/) | Korrigiert Fehler und Auslöschungen. Eignet sich zum Vergleich beider Fälle. |
| Rust | [reed-solomon-erasure](https://docs.rs/reed-solomon-erasure/latest/reed_solomon_erasure/) | Erzeugt Parität und stellt fehlende Stücke wieder her. |
| Go | [klauspost/reedsolomon](https://github.com/klauspost/reedsolomon) | Reconstruct baut als fehlend markierte Stücke wieder auf. |
| Deno | [ZXing · @zxing/library](https://github.com/zxing-js/library/blob/master/src/index.ts#L550-L557) | Symbolkorrektur mit QR-Parametern. In Deno mit dem Standardimport aus npm:@zxing/library@0.23.0 getestet. |
| PHP | [chillerlan/php-qrcode](https://github.com/chillerlan/php-qrcode) | Beispiel für Reed–Solomon-Kodierung und Fehlerkorrektur im QR-Format. |

## Quellen

- [MIT Lincoln Laboratory, das Problem hinter Reed–Solomon](https://www.ll.mit.edu/impact/empowering-digital-communications)
- [Reed und Solomon, Originalartikel von 1960](https://epubs.siam.org/doi/10.1137/0108018)
- [NASA, Reed–Solomon beim Uranus-Vorbeiflug](https://ntrs.nasa.gov/citations/19860056298)
- [NASA, Signallaufzeit beim Vorbeiflug](https://ntrs.nasa.gov/api/citations/19910073731/downloads/19910073731.pdf#page=124)
- [Carnegie Mellon, Einführung in Reed–Solomon-Codes](https://www.cs.cmu.edu/~guyb/realworld/reedsolomon/reed_solomon_codes.html)
- [RFC 5510, Verfahren zur Vorwärtsfehlerkorrektur](https://www.rfc-editor.org/rfc/rfc5510.html)
- [Reed–Solomon-Implementierung im TapeBytes-Prototyp](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [Deno, Module von npm importieren](https://docs.deno.com/examples/npm/)
- [Backblaze JavaReedSolomon](https://github.com/Backblaze/JavaReedSolomon)
- [reed-solomon-erasure.wasm](https://github.com/autonomys/reed-solomon-erasure.wasm)
- [reedsolo](https://pypi.org/project/reedsolo/)
- [reed-solomon-erasure](https://docs.rs/reed-solomon-erasure/latest/reed_solomon_erasure/)
- [klauspost/reedsolomon](https://github.com/klauspost/reedsolomon)
- [ZXing · @zxing/library](https://github.com/zxing-js/library/blob/master/src/index.ts#L550-L557)
- [chillerlan/php-qrcode](https://github.com/chillerlan/php-qrcode)

## Weitere Anleitungen

- [Wie TapeBytes Kassettendaten wiederherstellt und prüft](https://tapebytes.lucasciacca.com/de/guide/kopien-crc-reed-solomon/)
- [Wie der C60-Prototyp mit Stereo-DQPSK funktioniert](https://tapebytes.lucasciacca.com/de/guide/c60-prototyp-dqpsk-stereo/)
- [Wie du Dateien aus einer Kassetten-WAV wiederherstellst](https://tapebytes.lucasciacca.com/de/guide/kassetten-wav-dekodieren/)

[Kapazität unter Kodieren schätzen](https://tapebytes.lucasciacca.com/de/encode/)
