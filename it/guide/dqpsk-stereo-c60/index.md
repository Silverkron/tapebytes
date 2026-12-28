<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/

Come funziona il prototipo DQPSK stereo di TapeBytes per C60 — TapeBytes

Scopri il prototipo C60 di TapeBytes: DQPSK stereo, toni pilota, riparazione Reed–Solomon e circa 4,28 MB di capacità calcolata.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Come funziona il prototipo DQPSK stereo di TapeBytes per C60

Il prototipo C60 di TapeBytes invia dati a 4.800 o 6.000 bit/s per canale, variando la fase di più portanti in parallelo. A 6.000 bit/s il pianificatore indica circa 4,28 MB di archivio impacchettato sui due lati da 30 minuti. La capacità utilizzabile dipende dalla piastra, dal nastro e dal percorso di acquisizione.

## In questa guida

- [Perché la modalità C60 è sperimentale](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/#section-1)
- [Come la fase differenziale trasporta dati su più toni](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/#section-2)
- [Come marcatori e piloti a 6 kHz allineano i pacchetti](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/#section-3)
- [Come controlli e parità affrontano le cadute di segnale](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/#section-4)
- [Come si impacchettano i file sui lati A e B](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/#section-5)
- [Quanto contiene una C60 nominale secondo il pianificatore](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/#section-6)
- [Una prova stereo ripetibile su cassetta](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/#section-7)

## Perché la modalità C60 è sperimentale

Il prototipo è un formato di registrazione separato, disponibile in Codifica. Trasmette l’archivio su entrambe le tracce stereo, con un pilota di sincronismo dentro ognuna. Il codificatore genera un WAV per un lato oppure divide un archivio più grande fra due WAV. La modalità serve a confrontare sul nastro velocità e recuperabilità con i profili FSK standard.

Le velocità più alte chiedono più qualità al percorso audio. Il ricevitore deve separare varie portanti trasmesse insieme e distinguerne i cambiamenti di fase. Una prova diretta in software verifica il collegamento fra modem, struttura dei frame, riparazione e controlli dei file. Il passaggio sulla piastra è una prova separata. Per misurare la differenza, confronta le due velocità sullo stesso nastro e con lo stesso percorso di acquisizione.

## Come la fase differenziale trasporta dati su più toni

In DQPSK ogni portante rappresenta due bit come uno di quattro cambiamenti di fase rispetto al simbolo precedente sulla stessa frequenza. Le scelte corrispondono a 0°, +90°, −90° e 180°. Un simbolo iniziale fornisce la fase di partenza. Durante la trasmissione, il ricevitore confronta le fasi successive della stessa portante. Uno spostamento di fase comune a due simboli consecutivi incide meno sulla loro differenza.

TapeBytes trasmette 16 portanti dati a 4.800 bit/s per canale e 20 a 6.000 bit/s per canale. Un simbolo dura 320 campioni a 48 kHz, cioè 150 intervalli di simbolo al secondo. Alla velocità maggiore, 20 portanti × 2 bit × 150 intervalli al secondo fanno 6.000 bit/s su un canale, prima dell’overhead dei frame. Entrambe le tracce usano lo stesso schema in parallelo. I 48 kHz riguardano il campionamento delle forme d’onda. I bit/s riguardano invece quanti bit rappresentano le portanti.

Dei 320 campioni per intervallo, 256 sono la parte usata per l’analisi in frequenza e 64 formano un prefisso ciclico, una copia della coda messa all’inizio. Il prefisso lascia un margine per piccoli errori nell’inizio della finestra di analisi e per una propagazione limitata del segnale nel tempo. Quando cambia la velocità del nastro, restano importanti sia l’aggancio iniziale sia il pilota.

## Come marcatori e piloti a 6 kHz allineano i pacchetti

All’inizio di ogni pacchetto, due impulsi del pilota separati da una pausa formano un marcatore di acquisizione. Il ricevitore cerca entrambi gli impulsi, stima i tempi e comincia a leggere le finestre dei simboli successivi. La prima ricerca del formato copre fino ai primi 60 secondi della cattura. Se c’è un lungo tratto vuoto iniziale, ritaglialo su una copia del WAV acquisito, in modo che l’inizio della registrazione ricada nella finestra di ricerca.

Un pilota a 6 kHz accompagna le portanti dati su ciascun canale. La sua fase aiuta a correggere piccoli scarti di posizione durante la lettura del pacchetto. Ogni canale ha i propri marcatori e il proprio pilota, così il decoder elabora le tracce separatamente. La modalità FSK con riferimento, invece, riserva il canale destro al pilota a 3 kHz. Per il prototipo mantieni separati sinistra e destra anche durante la cattura.

La saturazione può deformare il segnale composto perché più portanti si possono sommare fino a produrre un picco elevato. La perdita delle frequenze alte o un’interruzione del pilota possono impedire al ricevitore di mantenere l’allineamento. Questi effetti dipendono da piastra, nastro e acquisizione. Il pilota offre informazioni di timing finché la registrazione lo conserva.

## Come controlli e parità affrontano le cadute di segnale

Un frame dati o di riparazione ha un’area di blocco da 1.024 byte e un’intestazione da 32 byte. L’intestazione indica lato, gruppo e posizione. Il decoder controlla separatamente intestazione e contenuto. Se il contenuto fallisce il CRC ma l’intestazione è valida, sa dove si trova il blocco mancante e può trattarlo come una cancellazione.

Il prototipo aggiunge otto blocchi di riparazione Reed–Solomon a ogni gruppo di massimo 64 blocchi dati. In un gruppo pieno, 64 blocchi validi su 72 possono fornire le informazioni per ricostruire i dati mancanti. Il codificatore alterna i blocchi di massimo quattro gruppi per distribuire i danni di un breve tratto di nastro. Se la caduta è più lunga, può superare il budget di uno o più gruppi. Perdere un intero canale stereo in genere elimina più blocchi di quanti la parità possa sostituire.

Dopo la riparazione, il decoder verifica di nuovo i byte del lato. Quando sono disponibili tutti i lati, verifica la corrispondenza di identificatori, posizioni e lunghezze, controlla il digest dell’archivio ricomposto e verifica ogni file estratto. Sono controlli dello stesso percorso di recupero che rende disponibili i file.

## Come si impacchettano i file sui lati A e B

In preparazione, TapeBytes confronta i byte originali di ciascun file con gzip e Brotli quando il browser supporta queste operazioni. Usa la rappresentazione che occupa meno spazio nell’archivio. I file molto ripetitivi possono ridursi di parecchio. Un’immagine o un archivio già compresso possono rimanere invariati. La dimensione impacchettata mostrata include il manifesto dei file ed è il valore usato per pianificare i lati.

Se l’archivio impacchettato rientra in un lato, Codifica offre il lato A. Per un archivio più grande che rientra nella capacità complessiva, divide i dati fra lato A e lato B. Ogni lato porta il digest dell’archivio, il proprio identificatore e la propria posizione. Puoi importare i due lati in qualsiasi ordine. Il primo lato verificato resta nella sessione corrente mentre TapeBytes aspetta l’altro. Conserva entrambe le catture e importa i lati nella stessa sessione. Per leggere un file impacchettato con Brotli serve un browser in grado di decomprimerlo.

## Quanto contiene una C60 nominale secondo il pianificatore

Una C60 offre 1.800 secondi nominali per lato. A 6.000 bit/s per canale, la modulazione potrebbe rappresentare 5,4 milioni di byte sui due lati se ogni simbolo portasse solo dati utili. Il pianificatore tiene conto di marcatori, intestazioni dei frame, allineamento, riparazioni e spazio per l’intestazione di ogni lato. Rimangono 2.140.120 byte di archivio impacchettato per lato, cioè 4.280.240 sui due lati. Il manifesto dei file occupa parte di questo budget.

Come verifica, un archivio impacchettato da quattro milioni di byte viene diviso in due porzioni da due milioni a 6.000 bit/s. Il WAV di ogni lato dura circa 1.682,61 secondi, ovvero 28 minuti e 2,61 secondi, con intestazioni e riparazioni incluse. A 4.800 bit/s il budget complessivo è più basso e quel pacchetto supera lo spazio disponibile. Qui i byte sono espressi in base decimale e i tempi sono nominali. Dimensione dell’archivio, durata utilizzabile e qualità della registrazione sul nastro sono vincoli distinti.

| Velocità per canale | Byte impacchettati per lato C60 | Byte impacchettati sui due lati |
| --- | --- | --- |
| 4.800 bit/s | 1.742.808 | 3.485.616 |
| 6.000 bit/s | 2.140.120 | 4.280.240 |

![Due barre mostrano il budget di archivio impacchettato per lato C60. Il profilo da 4.800 bit/s offre circa 1,743 MB, quello da 6.000 bit/s circa 2,140 MB.](https://tapebytes.lucasciacca.com/guide-figures/dqpsk-it.webp)

Il pianificatore stima 1.742.808 o 2.140.120 byte per lato da 30 minuti dopo aver sottratto l’intestazione di volume da 40 byte. Il calcolo riguarda il WAV generato. La resa fisica va verificata sulla piastra.

## Una prova stereo ripetibile su cassetta

In Codifica apri Prototipo C60 · dati stereo. Scegli Prepara il file di prova da 2 MB per generare il campione deterministico, oppure prepara un file piccolo che puoi scartare. Imposta durata della cassetta e velocità e annota dimensione originale, dimensione impacchettata e durata prevista. Genera i WAV dei lati previsti e decodificali direttamente come prima prova del percorso software.

Registra ogni WAV sul lato corrispondente con un collegamento stereo via cavo. Verifica prima i livelli su un campione breve e mantieni le tracce separate. Acquisisci la riproduzione in WAV PCM stereo non elaborato. Per l’importazione diretta, usa 48 kHz e 16 bit, come nei WAV del prototipo. Poi apri la cattura in Decodifica, nella scheda Da file, e importa il lato rimanente se richiesto. Confronta il file estratto con l’originale, byte per byte o controllandone il digest SHA-256 calcolato a parte.

Annota piastra, nastro, instradamento di ingresso e uscita, velocità, durata dei lati, blocchi riparati ed esito della verifica finale. Se il primo tentativo fallisce, riprova con la velocità più bassa, cambiando una sola impostazione alla volta. Nel repository ci sono test software che eliminano deliberatamente alcuni frame e simulano variazioni di velocità. Le tue acquisizioni dal nastro mostrano quanto regge la tua configurazione.

## Fonti

- [MathWorks, modulazione DQPSK e fase differenziale](https://www.mathworks.com/help/comm/ref/dqpskmodulatorbaseband.html)
- [TapeBytes, sorgente del modem stereo sperimentale](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-modem.js)
- [TapeBytes, pianificazione dei volumi e sorgente della riparazione](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [TapeBytes, test controllati di recupero per il prototipo](https://github.com/Silverkron/tapebytes/blob/main/tests/turbo.test.mjs)

## Guide correlate

- [Quanti dati contiene una musicassetta C60 o C90?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/)
- [Come funzionano FSK e 4-FSK nell’audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/)
- [Wow e flutter su musicassetta: come recuperare il clock dei dati](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/)
- [Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/)
- [Dati su musicassetta: copie, CRC32, SHA-256 e Reed–Solomon](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/)
- [Formato WAV e PCM: dai campioni digitali all’audio per cassetta](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
