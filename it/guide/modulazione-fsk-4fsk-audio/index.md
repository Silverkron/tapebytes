<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/

Come funzionano FSK e 4-FSK nell’audio per musicassetta — TapeBytes

Segui una sequenza di bit trasformata in toni e scopri come FSK e 4-FSK cambiano la velocità dei dati sul nastro.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Come funzionano FSK e 4-FSK nell’audio per musicassetta

Per salvare un file su cassetta, TapeBytes può usare un tono grave per uno 0 e uno più acuto per un 1. Vediamo come questa regola funziona e perché quattro toni possono trasportare più dati di due.

## In questa guida

- [Come può un tono rappresentare un dato?](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/#section-1)
- [Che cosa trasportano due toni?](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/#section-2)
- [Come fanno quattro toni a trasmettere il doppio?](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/#section-3)
- [Che differenza c’è tra frequenza e velocità dei dati?](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/#section-4)
- [Quale profilo provo sulla mia piastra?](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/#section-5)

## Come può un tono rappresentare un dato?

Immagina di dover mandare la sequenza 0, 1, 0. Se chi ascolta conosce la regola, basta inviare un tono grave, uno acuto e uno grave. Ciascun tono occupa un breve intervallo, così chi riceve sa quando passare al successivo.

Cambiare la frequenza del tono per rappresentare un dato si chiama modulazione a spostamento di frequenza, o FSK. La frequenza, espressa in hertz (Hz), indica quanti cicli compie il tono in un secondo.

## Che cosa trasportano due toni?

Con la FSK binaria, TapeBytes usa 1.200 Hz per 0 e 2.400 Hz per 1. Ciascuna scelta è un simbolo, cioè il valore trasmesso in un intervallo. Con due toni, un simbolo trasporta un bit. Un byte è composto da otto bit e richiede otto intervalli.

Nel profilo a 1.200 bit/s passano 1.200 di questi intervalli al secondo. Ciascuno dura circa 0,83 millisecondi, quindi le variazioni di tono sono molto rapide.

![Tre intervalli della stessa durata per i bit 0, 1, 0. I due intervalli esterni hanno una oscillazione, quello centrale ne ha due.](https://tapebytes.lucasciacca.com/guide-figures/binary-tones-it.webp)

Leggi da sinistra a destra. Il tratto centrale contiene due oscillazioni nello stesso tempo in cui il tono grave ne compie una.

## Come fanno quattro toni a trasmettere il doppio?

Con quattro frequenze, ogni tono può rappresentare una coppia di bit. TapeBytes usa 1.200 Hz per 00, 2.400 Hz per 01, 3.600 Hz per 10 e 4.800 Hz per 11. Per inviare 00011011 bastano ora quattro intervalli, uno per ciascuna coppia.

Il grafico usa proprio quella sequenza. Il nome 0x1B è un altro modo di scrivere lo stesso byte. Cerca i quattro tratti della stessa durata e osserva quante oscillazioni in più compaiono passando ai toni più acuti.

| Bit del simbolo | Tono in 4-FSK 2.400 |
| --- | --- |
| 00 | 1.200 Hz |
| 01 | 2.400 Hz |
| 10 | 3.600 Hz |
| 11 | 4.800 Hz |

![Forma d’onda del byte 0x1B. Quattro intervalli uguali rappresentano 00 a 1.200 Hz, 01 a 2.400 Hz, 10 a 3.600 Hz e 11 a 4.800 Hz.](https://tapebytes.lucasciacca.com/guide-figures/fsk-it.webp)

Le quattro fasce hanno la stessa durata. In ognuna il tono rappresenta la coppia di bit indicata in alto, così il byte 00011011 occupa quattro intervalli.

## Che differenza c’è tra frequenza e velocità dei dati?

Gli hertz misurano le oscillazioni del tono. Gli intervalli al secondo misurano quante volte TapeBytes può scegliere un nuovo tono. Questa seconda misura si chiama baud. I bit al secondo contano quanta informazione porta ciascuna scelta.

Sia FSK a 1.200 bit/s sia 4-FSK a 2.400 bit/s fanno 1.200 scelte al secondo. La 4-FSK trasporta il doppio perché a ogni scelta corrispondono due bit.

## Quale profilo provo sulla mia piastra?

Inizia con un file piccolo e un profilo a due toni. Verifica prima il WAV generato e poi la registrazione su nastro. Se recuperi il file, prova la 4-FSK con lo stesso collegamento e confronta durata e risultato.

La 4-FSK usa anche toni più acuti. Se la piastra o il nastro li attenuano, TapeBytes può confondere due valori. La velocità utile è quella con cui riesci a recuperare l’intero file sulla tua attrezzatura.

Nella tabella, ogni campione è un numero che registra il livello del suono in un preciso istante. Il WAV ne salva 48.000 al secondo per canale.

| Profilo | Dati per canale | Velocità dei simboli | Campioni per intervallo a 48 kHz | Toni in Hz |
| --- | --- | --- | --- | --- |
| FSK 300 | 300 bit/s | 300 baud | 160 | 1.200 / 2.400 |
| FSK 600 | 600 bit/s | 600 baud | 80 | 1.200 / 2.400 |
| FSK 1.200 | 1.200 bit/s | 1.200 baud | 40 | 1.200 / 2.400 |
| 4-FSK 1.200 | 1.200 bit/s | 600 baud | 80 | 1.200 / 1.800 / 2.400 / 3.000 |
| 4-FSK 2.400 | 2.400 bit/s | 1.200 baud | 40 | 1.200 / 2.400 / 3.600 / 4.800 |

## Fonti

- [Profili di modulazione e generazione FSK di TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Microchip TB3350, modulazione e demodulazione FSK binaria](https://ww1.microchip.com/downloads/aemDocuments/documents/MCU08/ApplicationNotes/ApplicationNotes/TB3350-Freq-shitKeyModDemodulation-TCPeriph-AVR-EB-DS90003350.pdf)
- [GNU Radio, documentazione sul recupero del timing dei simboli](https://wiki.gnuradio.org/index.php/Symbol_Sync)

## Guide correlate

- [Come TapeBytes trasforma un file in audio per cassetta](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/)
- [Formato WAV e PCM: dai campioni digitali all’audio per cassetta](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/)
- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/)
- [Perché la velocità del nastro conta per il recupero dei dati](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/)
- [Quanti dati contiene una musicassetta C60 o C90?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
