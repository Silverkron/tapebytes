<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/

Quanti dati contiene una musicassetta C60 o C90? — TapeBytes

Calcola quanti byte puoi registrare su una C60 o C90 con TapeBytes. Confronta capacità per lato, numero di copie e canali dati in 4-FSK.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Quanti dati contiene una musicassetta C60 o C90?

Con 4-FSK a 2.400 bit/s per canale dati, TapeBytes stima circa 0,79 MB di archivio per lato di una C60 e 1,19 MB per lato di una C90, usando dati stereo e una copia. Con due copie la stima scende a circa 0,40 MB e 0,59 MB per lato. I valori partono dalla durata nominale e non includono l’introduzione vocale. Una parte dell’archivio è riservata ai metadati dei file.

## In questa guida

- [Quanti minuti dura un lato di una C60 o C90?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/#section-1)
- [Come contano bit al secondo, canali dati e copie](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/#section-2)
- [Tabella C60 e C90 in TapeBytes a 2.400 bit/s](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/#section-3)
- [Perché lo spazio utile è inferiore al limite da bitrate](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/#section-4)
- [Ultimo blocco stereo e confronto con DQPSK](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/#section-5)

## Quanti minuti dura un lato di una C60 o C90?

Una C60 ha una durata nominale di 30 minuti per lato, pari a 1.800 secondi. Una C90 offre 45 minuti per lato, pari a 2.700 secondi. In Codifica imposta la durata del lato che stai registrando. Per stimare il totale della cassetta, calcola lo spazio per ciascun lato e somma i risultati. In FSK prepara un WAV per lato.

La durata riguarda il tempo di registrazione del nastro. Se una parte del lato è già occupata, usa il tempo che rimane. Quando il WAV arriva quasi a fine lato, contano anche il tratto iniziale non registrabile e la durata effettiva sulla piastra. Lascia un margine e controlla che la registrazione includa l’ultimo blocco.

Separa la dimensione dell’archivio da quella del WAV. L’archivio contiene i byte trasmessi dal segnale. Il WAV memorizza i campioni audio, quindi una registrazione stereo abbastanza lunga può richiedere decine o centinaia di megabyte sul computer anche se la cassetta trasporta un file molto più piccolo.

## Come contano bit al secondo, canali dati e copie

Per stimare un limite prima dell’overhead, moltiplica i secondi disponibili per il bitrate di ciascun canale dati e per il numero dei canali dati. Dividi per otto e per il numero di copie. Per un lato C60 a 2.400 bit/s, con un canale dati e una copia, il conto è 1.800 × 2.400 ÷ 8 = 540.000 byte. Con due canali dati si arriva a 1.080.000 byte per una copia. Registrando due copie, il limite torna a 540.000 byte.

Conta i canali impiegati per l’archivio, al di là del numero di canali del WAV. In modalità Stereo + riferimento, il canale destro porta un tono di sincronizzazione a 3 kHz e il sinistro porta i dati. A parità di profilo e copie, la durata prevista è la stessa del mono. Disattivando il riferimento in stereo, TapeBytes trasmette contemporaneamente blocchi distinti a sinistra e a destra.

Le copie riducono la capacità disponibile in cambio di un’altra possibilità di leggere il blocco. Con due copie su dati stereo, i blocchi ripetuti passano su canali opposti e a istanti diversi. Questo può aiutare con una caduta di segnale o con un problema su un canale. Il bitrate nominale descrive la velocità del segnale mentre trasmette dati. La velocità affidabile della tua piastra si verifica con un recupero reale.

## Tabella C60 e C90 in TapeBytes a 2.400 bit/s

Tutti gli esempi usano 4-FSK a 2.400 bit/s per canale dati, la durata nominale del lato e nessuna introduzione vocale. Le stime includono l’overhead dei blocchi e i tempi fissi dell’encoder. Il budget dell’archivio comprende i metadati oltre ai byte dei file. I totali sui due lati corrispondono a due WAV FSK separati con le stesse impostazioni.

I numeri sono byte calcolati dal software. Un MB decimale è pari a 1.000.000 di byte e un KiB a 1.024 byte. Se un file è vicino al limite, confronta i byte. Queste cifre dipendono dal formato e la qualità della registrazione va verificata sulla tua attrezzatura.

Il limite indicato in tabella è la dimensione massima di un archivio che rientra nella durata prevista del lato. La durata può anche cambiare a scatti: un solo byte può richiedere un blocco aggiuntivo o cambiare il riempimento degli ultimi slot stereo. Per questo la durata di un piccolo file di prova non va moltiplicata come se ogni byte avesse lo stesso costo. Nel codec puoi usare capacity([], 1800, 0, {profile: '4fsk2400', stereoData: true, redundancy: 2}) e sommare il campo overhead al budget dei file. Il risultato è il limite di 396.288 byte di archivio riportato in tabella.

| Cassetta | Canali dati | Copie | Byte di archivio per lato | Byte di archivio sui due lati |
| --- | --- | --- | --- | --- |
| C60 | 1 | 1 | 397.079 | 794.158 |
| C60 | 1 | 2 | 198.539 | 397.078 |
| C60 | 2 | 1 | 793.367 | 1.586.734 |
| C60 | 2 | 2 | 396.288 | 792.576 |
| C90 | 1 | 1 | 595.881 | 1.191.762 |
| C90 | 1 | 2 | 297.940 | 595.880 |
| C90 | 2 | 1 | 1.190.825 | 2.381.650 |
| C90 | 2 | 2 | 594.944 | 1.189.888 |

![Grafico a barre del budget archivio per lato in 4-FSK stereo: C60 0,793 MB con una copia e 0,396 MB con due. C90 1,191 MB con una copia e 0,595 MB con due.](https://tapebytes.lucasciacca.com/guide-figures/capacity-it.webp)

Calcolo del pianificatore TapeBytes per dati stereo a 2.400 bit/s per canale, senza introduzione. Nel budget dell’archivio rientrano anche i metadati dei file.

## Perché lo spazio utile è inferiore al limite da bitrate

L’encoder FSK raccoglie i file in un archivio e lo divide in blocchi da al massimo 1.024 byte. Ogni blocco ha una pausa iniziale, un preambolo e un’intestazione. Il preambolo e i 40 byte dell’intestazione viaggiano a 300 simboli al secondo in FSK binaria. Con la pausa di 50 ms, passano circa 1,223 secondi prima dei dati di ciascun blocco. Trasmettere i 1.024 byte di un blocco pieno richiede circa 3,413 secondi a 2.400 bit/s.

Aggiungere file o usare nomi più lunghi aumenta i metadati. L’archivio registra informazioni come nomi dei file, lunghezze e valori SHA-256. Se selezioni l’introduzione vocale, anche quella occupa del tempo. Per questo la stessa somma di byte distribuita fra molti file può avere una durata diversa.

Per riprodurre un esempio, considera un solo file demo.bin da 100.000 byte con tipo MIME application/octet-stream, nessuna introduzione vocale, 4-FSK 2.400, dati stereo e due copie. L’archivio è da 100.149 byte e occupa 98 blocchi logici. TapeBytes calcola circa 456,14 secondi, ovvero 7 minuti e 36 secondi. È la durata del segnale generato, a cui puoi aggiungere un margine per il nastro iniziale o per le pause nella registrazione.

Per osservare la differenza senza usare dati personali, puoi confrontare un file binario di prova con più file che abbiano insieme la stessa dimensione. Mantieni le stesse impostazioni di profilo e copie e leggi le due stime in Codifica. La durata può cambiare perché il manifesto dell’archivio cresce e si sposta il punto in cui terminano i dati rispetto ai confini dei blocchi.

## Ultimo blocco stereo e confronto con DQPSK

Uno slot stereo termina quando finisce il più lungo dei suoi due blocchi. Un blocco finale corto o un numero dispari di blocchi può lasciare parte di un canale in silenzio. Il layout TVBLK005 incrocia le ultime copie quando questa disposizione riduce la durata. Il decoder distingue le registrazioni precedenti tramite l’identificativo del formato.

La modalità sperimentale DQPSK usa un trasporto separato. A 6.000 bit/s per canale dati, il pianificatore indica 2.140.160 byte impacchettati per lato nominale di una C60, circa 4,28 MB sui due lati. La stima tiene conto dell’overhead del suo trasporto e dello spazio riservato alla riparazione. Compressione e metadati incidono su quanti byte del file originale entrano. La stima va verificata su nastro e piastra.

Per sapere se una selezione entra in cassetta, usa i file reali e le impostazioni che userai in Codifica. Confronta la durata prevista con il tempo rimasto. Dopo aver registrato e riprodotto il nastro, verifica i file recuperati. Questo passaggio ti permette di scegliere un profilo sulla base della resa del tuo impianto.

## Fonti

- [Codec FSK di TapeBytes e calcolo della durata](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Pianificazione di capacità e volumi DQPSK](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [Documentazione TapeBytes su modalità audio e capacità](https://github.com/Silverkron/tapebytes/blob/main/docs/audio-modes.md)

## Guide correlate

- [Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/)
- [Come funzionano FSK e 4-FSK nell’audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/)
- [Come funziona il prototipo DQPSK stereo di TapeBytes per C60](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
