<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/

Come codificare file digitali in audio per musicassetta — TapeBytes

Segui un file in TapeBytes, dai byte e metadati ai toni FSK e al WAV da registrare. Un esempio riproducibile mostra come verificare il recupero.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Come codificare file digitali in audio per musicassetta

TapeBytes impacchetta i byte dei file in un archivio, divide l’archivio in blocchi numerati e rappresenta i bit con toni audio. Scrive i campioni in un WAV da riprodurre verso la piastra. Un decoder compatibile legge i toni e ricostruisce i file originali.

## In questa guida

- [Dai file selezionati all’archivio](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/#section-1)
- [Come si formano i blocchi numerati](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/#section-2)
- [Come i byte diventano toni audio](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/#section-3)
- [Dove finiscono i blocchi e le loro copie](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/#section-4)
- [Dal segnale generato al WAV da registrare](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/#section-5)
- [Riproduci l’esempio con il WAV scaricabile](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/#section-6)

## Verifica l’esempio

[Scarica il testo originale](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Scarica il WAV di prova](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## Dai file selezionati all’archivio

Il file di partenza può essere un testo, un’immagine o un altro documento. L’encoder legge i byte e prepara un manifest con nome o percorso relativo, tipo, dimensione e hash SHA-256. L’archivio comincia con un campo di quattro byte che indica la lunghezza del manifest UTF-8. Seguono il manifest e i byte dei singoli file, nello stesso ordine delle voci.

Il manifest indica al decoder dove comincia ogni file e quanto è lungo. Il percorso relativo aiuta a distinguere documenti con lo stesso nome in cartelle diverse. L’hash SHA-256 offre un valore da confrontare con quello dei byte recuperati. Chi può riscrivere l’intero archivio può sostituire anche quel valore. Per un confronto indipendente conserva il file originale o un hash ottenuto separatamente.

Nel percorso FSK standard, TapeBytes scrive direttamente questi byte nell’archivio. Un file già compresso, come uno ZIP o un JPEG, viene trasportato nella forma in cui si trova. La generazione del WAV lascia invariati i byte del file. Il percorso sperimentale DQPSK può invece scegliere una rappresentazione compressa senza perdita per singoli file prima della trasmissione.

## Come si formano i blocchi numerati

Il trasporto FSK divide l’archivio in blocchi da al massimo 1.024 byte. Ogni blocco ha un’intestazione di 40 byte con informazioni come profilo di modulazione, lunghezza dell’archivio, indice del blocco e numero della copia. Le verifiche CRC coprono intestazione e dati del blocco. Un altro CRC permette di verificare l’intero archivio dopo il riassemblaggio.

Ogni intestazione è preceduta da 50 ms di pausa e da un preambolo alternato di 32 simboli. Preambolo e intestazione viaggiano a 300 bit/s. Insieme alla pausa richiedono circa 1,223 secondi per blocco, anche quando i dati che seguono usano un profilo più veloce. L’ultimo blocco può essere corto, ma la sua intestazione resta della stessa lunghezza. Raddoppiare la velocità dei dati quindi incide solo su una parte del tempo totale.

Un difetto del nastro può colpire alcuni blocchi e risparmiarne altri. Ciascuna copia ha la propria intestazione e descrive lo stesso archivio. Il decoder può così colmare una posizione mancante con una copia valida, anche se la trova sull’altro canale.

## Come i byte diventano toni audio

Nella FSK binaria ogni simbolo porta un bit. TapeBytes usa 1.200 Hz per lo zero e 2.400 Hz per l’uno. Il profilo FSK a 1.200 bit/s trasmette 1.200 simboli al secondo. A 48 kHz ogni simbolo occupa 40 campioni, quindi un byte richiede otto simboli e 320 campioni.

Nel profilo 4-FSK a 2.400 bit/s i toni di 1.200, 2.400, 3.600 e 4.800 Hz rappresentano le coppie 00, 01, 10 e 11. La velocità resta di 1.200 simboli al secondo, ma ogni simbolo porta due bit. Un byte occupa quattro simboli e 160 campioni. Per esempio, il byte esadecimale A6 equivale a 10100110 in binario e viene trasmesso come 10, 10, 01, 10.

La frequenza di un tono si misura in hertz, i simboli si contano al secondo e la velocità dei dati si misura in bit/s. L’encoder calcola i valori dei campioni per ogni tono e li dispone uno dopo l’altro nel canale scelto. Sul nastro anche i toni più alti devono rientrare nella banda che la piastra riesce a registrare e riprodurre.

![Diagramma dal file di esempio di 15 byte al WAV mono di 4,013 secondi, passando per un archivio di 156 byte, un blocco con CRC e la modulazione FSK.](https://tapebytes.lucasciacca.com/guide-figures/encode-audio-it.webp)

Il file di prova usa un blocco a 1.200 bit/s. I valori 1.200 e 2.400 Hz indicano le frequenze dei due toni. Il PCM memorizza la forma d’onda a 48 kHz.

## Dove finiscono i blocchi e le loro copie

La modalità mono usa un solo canale per i dati. In stereo con riferimento i dati sono a sinistra e a destra c’è un tono continuo a 3 kHz che aiuta a seguire la velocità del nastro. In stereo dati i due canali portano blocchi diversi e possono trasmetterne due nello stesso momento. Durante registrazione e acquisizione vanno mantenuti separati.

Con due copie stereo, nel layout a coppie ogni blocco passa sull’altro canale in un momento diverso. Quando i tempi lo consentono, TapeBytes incrocia anche la disposizione degli ultimi tre blocchi per accorciare la coda. TVBLK005 identifica questa disposizione, mentre TVBLK004 identifica quella a coppie. Il decoder usa il formato dichiarato per interpretare gli intervalli e per cercare eventuali intestazioni illeggibili.

Le copie aggiuntive offrono più occasioni di recuperare un blocco e allungano la registrazione. La stima che trovi in Codifica tiene conto di profilo, canali, numero di copie, metadati, blocchi ed eventuale introduzione parlata.

## Dal segnale generato al WAV da registrare

TapeBytes scrive il segnale in PCM a 16 bit con 48.000 campioni al secondo per canale. L’intestazione del WAV descrive la rappresentazione dei campioni e quanti canali sono presenti. Il contenuto del documento o dell’immagine viaggia nella sequenza dei toni. Puoi quindi riprodurre il WAV e registrarlo dall’ingresso di linea della piastra come un normale segnale audio.

L’introduzione vocale è facoltativa. Può essere utile per riconoscere una registrazione all’ascolto, ma occupa spazio sullo stesso lato. Il segnale FSK include anche un tono iniziale per la temporizzazione, distinto dal riferimento continuo facoltativo sul canale destro. Lascia margine per la parte iniziale del nastro e registra il WAV fino alla fine per conservare gli ultimi blocchi.

Trasferisci il WAV alla piastra usando l’uscita audio e il suo ingresso di linea. Regola il volume prima della registrazione e prova una cattura breve per accertarti che i picchi non saturino. Quel controllo riguarda il segnale che contiene i dati e va ripetuto se cambiano livello, collegamento o piastra.

## Riproduci l’esempio con il WAV scaricabile

Il file tapebytes-demo.txt contiene i quattordici caratteri ASCII TapeBytes demo seguiti da un fine riga LF, esadecimale 0A. L’originale è lungo 15 byte. In Mono, FSK a 1.200 bit/s, una copia e nessuna introduzione parlata, l’esempio allegato codifica un archivio di 156 byte in un unico blocco. Il WAV contiene 192.640 frame e dura circa 4,013 secondi.

Il WAV occupa 385.324 byte. La maggior parte dello spazio rappresenta il tempo trascorso sul segnale audio, compresi tono iniziale, sincronizzazione e dati. I 15 byte recuperati hanno SHA-256 b7879a4bab18d3ad683ad0d185d1084d7b46549200f2a313dd2e6e713176f4fb. Confronta gli hash prima e dopo il passaggio, oltre a controllare il file estratto.

Importa il WAV di prova in Decodifica con Mono selezionato, oppure generalo dal testo fornito e scegli Verifica il WAV generato. Poi registra lo stesso WAV su cassetta e acquisiscilo dalla piastra come un file separato. La prima verifica esercita insieme encoder e decoder. La seconda misura che cosa ha conservato il percorso fisico.

## Fonti

- [Encoder, struttura dell’archivio e profili di modulazione di TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Generazione dei WAV stereo e del riferimento in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)
- [Nota tecnica Microchip su modulazione e demodulazione FSK](https://ww1.microchip.com/downloads/aemDocuments/documents/MCU08/ApplicationNotes/ApplicationNotes/TB3350-Freq-shitKeyModDemodulation-TCPeriph-AVR-EB-DS90003350.pdf)

## Guide correlate

- [Formato WAV e PCM: dai campioni digitali all’audio per cassetta](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/)
- [Come funzionano FSK e 4-FSK nell’audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/)
- [Quanti dati contiene una musicassetta C60 o C90?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/)
- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
