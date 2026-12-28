<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/

Come funziona il prototipo DQPSK stereo di TapeBytes per C60 — TapeBytes

Scopri come funziona il prototipo C60 in DQPSK, perché stima circa 4,28 MB su una cassetta e come verificarlo sulla tua piastra.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Come funziona il prototipo DQPSK stereo di TapeBytes per C60

Il prototipo C60 è una modalità sperimentale di TapeBytes. Il pianificatore stima circa 4,28 MB sui due lati a 6.000 bit/s per canale. Qui vediamo come ottiene quella capacità e che cosa devi verificare sulla tua piastra.

## In questa guida

- [Che cosa provo con il prototipo C60?](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/#section-1)
- [Come può un tono trasportare dati senza cambiare frequenza?](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/#section-2)
- [Come trova il punto da cui iniziare a leggere?](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/#section-3)
- [Che cosa succede se un tratto del nastro è rovinato?](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/#section-4)
- [Che cosa contiene il WAV di ciascun lato?](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/#section-5)
- [Quanto entra davvero su una C60?](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/#section-6)
- [Come confronto le due velocità sulla mia piastra?](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/#section-7)

## Che cosa provo con il prototipo C60?

Nella modalità standard, TapeBytes sceglie in ogni intervallo quale tono riprodurre. Il prototipo usa diversi toni insieme, sia a sinistra sia a destra. Questo permette di trasmettere più dati nello stesso tempo.

Puoi verificare un WAV generato direttamente in Decodifica. Per capire se la tua attrezzatura conserva il segnale, serve anche una prova separata su nastro, con registrazione e acquisizione stereo.

## Come può un tono trasportare dati senza cambiare frequenza?

Un tono ripete la stessa oscillazione. La fase dice in quale punto dell’oscillazione ci troviamo. Immagina una lancetta che gira. Anticiparla di un quarto di giro cambia la sua posizione di 90 gradi, anche se continua a girare alla stessa velocità.

Nel prototipo, una coppia di bit sceglie uno di quattro cambiamenti da un intervallo al successivo. TapeBytes legge la differenza fra due fasi consecutive. Questa è la modulazione differenziale di fase a quattro stati, abbreviata DQPSK.

Alla velocità più alta lavorano 20 toni dati per canale. Ognuno porta due bit per intervallo, a 150 intervalli al secondo. Il conto dà 20 × 2 × 150 = 6.000 bit al secondo per canale prima degli altri segnali necessari alla lettura.

![Due curve dello stesso tono mostrano un picco che nella seconda curva arriva un quarto di ciclo prima.](https://tapebytes.lucasciacca.com/guide-figures/phase-shift-it.webp)

Confronta i due punti colorati. Un anticipo di 90° sposta il picco di un quarto di ciclo. Il numero di oscillazioni nello stesso tempo rimane uguale.

## Come trova il punto da cui iniziare a leggere?

Ogni pacchetto, cioè un tratto di segnale che trasporta un blocco, comincia con due brevi impulsi separati da una pausa. Questi marcatori aiutano TapeBytes a trovare l’inizio dei dati.

Durante il pacchetto, un tono pilota a 6.000 Hz aiuta a seguire piccoli cambiamenti nella velocità. Ciascun canale ha il proprio pilota insieme ai propri dati. Mantieni separati sinistra e destra e controlla che i picchi non vengano appiattiti dal livello di registrazione.

![Picchi all’inizio di un pacchetto generato. Due gruppi di impulsi sono separati da una pausa, poi iniziano insieme dati e pilota.](https://tapebytes.lucasciacca.com/guide-figures/packet-start-it.webp)

I due impulsi indicano dove cercare l’inizio dei dati. I picchi azzurri mostrano l’inizio del pacchetto, quando il pilota accompagna i toni dei dati.

## Che cosa succede se un tratto del nastro è rovinato?

Il prototipo aggiunge otto blocchi di riparazione per ogni gruppo di massimo 64 blocchi dati. Sono informazioni calcolate a partire dal contenuto del gruppo con un metodo chiamato Reed–Solomon.

In un gruppo pieno, 64 blocchi validi su 72 possono bastare a ricostruire quelli mancanti. Una lunga interruzione, o un intero canale perso, può superare il margine di riparazione. I file si possono scaricare solo quando i controlli finali riescono.

## Che cosa contiene il WAV di ciascun lato?

TapeBytes prepara i file insieme in un archivio, cioè un pacchetto che contiene i dati e i dettagli per ricostruirli. Se il browser lo permette, prova gzip e Brotli, due metodi di compressione senza perdita, e usa una versione compressa solo se occupa meno spazio.

Se l’archivio entra in un lato, scarichi il WAV del lato A. Se richiede entrambi, scarichi due WAV e registri ciascuno sul proprio lato. In Decodifica puoi aprire le due catture in qualsiasi ordine.

## Quanto entra davvero su una C60?

Su una C60 nominale ci sono 30 minuti per lato. Usando entrambi i canali a 6.000 bit/s, il pianificatore stima circa 2,14 MB impacchettati per lato, pari a circa 4,28 MB sui due lati. La stima tiene conto del tempo usato per segnali di allineamento e riparazione.

Il grafico confronta le due velocità disponibili per lo stesso lato. I file originali possono avere una dimensione diversa dall’archivio, perché alcuni si comprimono e ogni file richiede informazioni per ricostruirlo.

| Velocità per canale | Byte impacchettati per lato C60 | Byte impacchettati sui due lati |
| --- | --- | --- |
| 4.800 bit/s | 1.742.808 | 3.485.616 |
| 6.000 bit/s | 2.140.120 | 4.280.240 |

![Due barre mostrano il budget di archivio impacchettato per lato C60. Il profilo da 4.800 bit/s offre circa 1,743 MB, quello da 6.000 bit/s circa 2,140 MB.](https://tapebytes.lucasciacca.com/guide-figures/dqpsk-it.webp)

Confronta la quantità di dati impacchettati che il software stima su uno stesso lato di 30 minuti alle due velocità. Il grafico usa un MB pari a un milione di byte.

## Come confronto le due velocità sulla mia piastra?

In Codifica apri il prototipo C60 e inizia con un file piccolo. Genera un WAV, controllalo in Decodifica, poi registralo sul nastro. Acquisisci l’audio riprodotto mantenendo separati i canali e apri il WAV catturato in Decodifica.

Ripeti la prova a 4.800 e a 6.000 bit/s usando gli stessi collegamenti e livelli. Confronta durata e file recuperati. Il calcolo della capacità descrive quanto può entrare nel WAV generato, mentre la prova mostra che cosa puoi recuperare dal tuo nastro.

## Fonti

- [MathWorks, modulazione DQPSK e fase differenziale](https://www.mathworks.com/help/comm/ref/dqpskmodulatorbaseband.html)
- [TapeBytes, sorgente del modem stereo sperimentale](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-modem.js)
- [TapeBytes, pianificazione dei volumi e sorgente della riparazione](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [TapeBytes, test controllati di recupero per il prototipo](https://github.com/Silverkron/tapebytes/blob/main/tests/turbo.test.mjs)

## Guide correlate

- [Che cos’è Reed–Solomon e come recupera i dati mancanti](https://tapebytes.lucasciacca.com/it/guide/codice-reed-solomon/)
- [Quanti dati contiene una musicassetta C60 o C90?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/)
- [Come funzionano FSK e 4-FSK nell’audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/)
- [Perché la velocità del nastro conta per il recupero dei dati](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/)
- [Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/)
- [Come TapeBytes recupera e verifica i dati su musicassetta](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/)
- [Formato WAV e PCM: dai campioni digitali all’audio per cassetta](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
