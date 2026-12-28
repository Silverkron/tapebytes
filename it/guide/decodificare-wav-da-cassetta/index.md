<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/

Come si decodifica un WAV da musicassetta per tornare ai file — TapeBytes

Scopri come TapeBytes trova le intestazioni, demodula i toni FSK, recupera i blocchi e verifica i file. Interpreta il risultato di una decodifica incompleta.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Come si decodifica un WAV da musicassetta per tornare ai file

TapeBytes legge i campioni audio, individua i blocchi e riconosce i toni che trasportano i dati. Accetta ogni blocco dopo averne controllato il CRC. Quando tutti i blocchi sono presenti, verifica l’archivio ricostruito e controlla l’hash SHA-256 di ciascun file prima di renderlo scaricabile.

## In questa guida

- [Partire da una cattura completa con i canali giusti](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/#section-1)
- [Trovare l’inizio dei blocchi e leggere l’intestazione](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/#section-2)
- [Leggere i toni al momento giusto](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/#section-3)
- [Unire le copie valide senza contare i duplicati](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/#section-4)
- [Riassemblare l’archivio e verificare ogni file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/#section-5)
- [Provare la decodifica e diagnosticare un blocco mancante](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/#section-6)

## Verifica l’esempio

[Scarica il testo originale](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Scarica il WAV di prova](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## Partire da una cattura completa con i canali giusti

Il percorso principale di decodifica FSK lavora su uno o due canali PCM a 48 kHz. Puoi importare il WAV che hai generato in origine oppure un WAV acquisito dall’uscita di linea della piastra. Nella cattura da nastro i campioni possono essere sensibilmente diversi da quelli generati. Rumore di fondo, variazioni di livello e piccoli scarti di velocità possono essere presenti anche quando il file viene recuperato byte per byte.

Se la registrazione è stereo, conserva i canali separati. In modalità dati più riferimento, il sinistro porta i blocchi e il destro deve conservare il tono continuo a 3 kHz per la correzione dedicata. In stereo dati i blocchi possono essere su entrambi i canali. Per l’esempio mono qui disponibile, seleziona Mono e usa il canale audio del file. Il trasporto sperimentale DQPSK usa un proprio decoder e può assemblare i lati acquisiti separatamente.

## Trovare l’inizio dei blocchi e leggere l’intestazione

Nei formati FSK a blocchi il trasmettitore scrive una breve sequenza di sincronizzazione e un’intestazione a 300 bit/s. Il decoder passa in rassegna i campioni con più fasi di partenza e cerca un identificatore di formato come TVBLK003, TVBLK004 o TVBLK005. L’identificatore precede i campi che indicano profilo di modulazione, lunghezza dell’archivio, indice, lunghezza prevista del blocco e numero della copia.

Il decoder controlla il CRC dell’intestazione e la coerenza dei suoi campi. Un pattern simile all’identificatore rilevato nel rumore, da solo, non basta a individuare un blocco utilizzabile. Un’intestazione valida fornisce una stima dell’inizio dei dati e indica quali toni e quale durata dei simboli aspettarsi nella parte dati più veloce.

Se la scansione iniziale salta un’intestazione, TapeBytes può sfruttare quelle vicine già validate per stimare dove cercare l’intervallo mancante. Prima di leggere il contenuto, l’intestazione recuperata deve comunque superare i controlli previsti. La posizione attesa serve a restringere la ricerca.

## Leggere i toni al momento giusto

Un rilevatore di frequenze analizza il segnale vicino alla posizione prevista di ogni simbolo. La FSK binaria usa due toni, corrispondenti a un bit per simbolo. La 4-FSK ha quattro toni da distinguere, quindi un simbolo riconosciuto fornisce due bit. Il decoder combina in ordine i simboli rilevati per formare i byte.

Con un riferimento valido sul canale destro, TapeBytes può correggere la temporizzazione ricampionando il canale dati secondo gli intervalli misurati sul riferimento. Per le registrazioni senza correzione dedicata, se l’opzione è attiva, la lettura ordinaria può usare il tono d’apertura per stimare uno scarto di velocità costante. Comincia con intervalli tra simboli fissi e controlla il blocco ottenuto.

Se un blocco non supera il controllo, il decoder ha un percorso di recupero temporale che stima le posizioni dei simboli direttamente dai toni dei dati. Può provare fasi di partenza vicine e rileggere il blocco. I byte ricostruiti devono ancora coincidere con il CRC nell’intestazione. I nuovi tentativi possono correggere alcuni errori di timing se il segnale è presente. Campioni mancanti o saturati possono rendere il blocco irrecuperabile.

## Unire le copie valide senza contare i duplicati

Il decoder raggruppa i blocchi in base a campi come formato, lunghezza dell’archivio, CRC atteso dell’archivio, profilo e numero di copie. In ciascun gruppo ogni indice occupa una sola posizione. Se la prima copia non supera il CRC dei dati, TapeBytes può accettare una copia valida trovata più avanti sullo stesso canale o sull’altro.

Il progresso conta gli indici distinti recuperati per quel gruppo. Per esempio, 115 su 116 significa che manca ancora un blocco, anche se la registrazione contiene due copie. Trovare una nuova copia di un blocco già accettato non incrementa il conteggio.

Nel trasporto FSK attuale il decoder seleziona una copia leggibile per ogni blocco. Il CRC scarta i byte alterati e le copie danno più occasioni per leggere lo stesso blocco. Nel trasporto sperimentale DQPSK, la correzione Reed–Solomon può anche ricostruire alcuni blocchi mancanti usando dati di riparazione separati.

![Schema del decoder: acquisizione PCM, preambolo, intestazione, lettura dei toni, CRC del blocco e verifica di archivio e file.](https://tapebytes.lucasciacca.com/guide-figures/decode-audio-it.webp)

Il preambolo e l’intestazione individuano i simboli dati. Il decoder recupera una copia valida di ogni blocco, poi verifica l’archivio ricostruito e lo SHA-256 di ciascun file.

## Riassemblare l’archivio e verificare ogni file

Quando ci sono tutti i blocchi, TapeBytes dispone i byte in ordine di indice, adatta il risultato alla lunghezza dichiarata dell’archivio e ne controlla il CRC. Il manifest indica nomi, tipi, dimensioni e hash SHA-256 dei file. Il programma estrae il numero di byte dichiarato e calcola un nuovo hash per ciascun file.

Per l’esempio mono allegato, il risultato atteso è tapebytes-demo.txt, 15 byte. Ha SHA-256 b7879a4bab18d3ad683ad0d185d1084d7b46549200f2a313dd2e6e713176f4fb. Calcolare separatamente l’hash e confrontarlo con quello dell’originale permette di controllare il contenuto recuperato, indipendentemente da quanto sembrino simili le due forme d’onda.

Per verificare il risultato in modo indipendente dopo averlo scaricato, calcola l’hash con un programma locale. Su macOS puoi usare shasum -a 256 tapebytes-demo.txt. Su Linux è comune il comando sha256sum tapebytes-demo.txt. Confronta i 64 caratteri esadecimali con il digest atteso.

## Provare la decodifica e diagnosticare un blocco mancante

Importa il WAV allegato in Decodifica, seleziona Mono e scarica il testo recuperato. Confronta il suo hash con quello riportato sopra. Ripeti la prova su un’acquisizione ottenuta riproducendo la cassetta. Conserva sia il WAV generato sia la cattura separata per distinguere un problema di codifica da un problema di riproduzione o registrazione.

Una seconda prova in software mostra l’effetto delle copie. Genera 2.304 byte con il byte di indice i uguale a i modulo 256, salvali come blocks.bin con tipo application/octet-stream e usa stereo dati, FSK a 1.200 bit/s e due copie senza introduzione vocale. Con il codec attuale l’archivio misura 2.453 byte e ha tre blocchi. Silenzia solo i dati della prima copia del primo blocco, mantenendo l’intestazione e l’altro canale. La seconda copia valida dà ancora tre blocchi recuperati. Se silenzi i dati di entrambe le copie di quel blocco, il decoder riporta due blocchi su tre.

Per una cattura reale incompleta controlla di aver registrato tutto il WAV e conservato entrambi i canali, se previsti. Poi verifica livello, saturazione, velocità del nastro e impostazione dei canali. Confronta il risultato con una nuova cattura prima di elaborare l’audio. Se il WAV originale funziona ma le catture continuano a perdere blocchi, per una nuova registrazione puoi provare un bitrate più basso o più copie.

## Fonti

- [Scansione dei blocchi e assemblaggio dell’archivio in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Recupero del timing FSK in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/fsk-timing.js)
- [Correzione tramite riferimento e decodifica delle registrazioni](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)
- [Riferimento GNU Radio per la sincronizzazione dei simboli](https://wiki.gnuradio.org/index.php/Symbol_Sync)

## Guide correlate

- [Come codificare file digitali in audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/)
- [Formato WAV e PCM: dai campioni digitali all’audio per cassetta](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/)
- [Wow e flutter su musicassetta: come recuperare il clock dei dati](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/)
- [Dati su musicassetta: copie, CRC32, SHA-256 e Reed–Solomon](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/)

[Apri il decoder per musicassetta](https://tapebytes.lucasciacca.com/it/decode/)
