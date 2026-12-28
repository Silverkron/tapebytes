<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/

Wow e flutter su musicassetta: come recuperare il clock dei dati — TapeBytes

Scopri come le variazioni di velocità spostano i simboli FSK e come TapeBytes recupera i blocchi con pilota a 3 kHz, timing adattivo e CRC.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Wow e flutter su musicassetta: come recuperare il clock dei dati

Una piastra può riprodurre un segnale dati a una velocità leggermente diversa da quella di registrazione. Anche un piccolo errore fa slittare la finestra con cui il decoder legge i simboli. TapeBytes può correggere il timing usando un riferimento stereo continuo oppure stimarlo dai dati della registrazione.

## In questa guida

- [Scarto di velocità, wow e flutter](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/#section-1)
- [Quanto si accumula un piccolo errore di velocità](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/#section-2)
- [A cosa servono il tono iniziale e il riferimento a 3 kHz](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/#section-3)
- [Come TapeBytes riprova la lettura dai toni dei dati](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/#section-4)
- [Come interpretare un recupero riuscito](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/#section-5)
- [Come distinguere deriva, saturazione e cadute di segnale](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/#section-6)

## Scarto di velocità, wow e flutter

Uno scarto di velocità costante allunga o accorcia tutto il segnale. Quando la piastra gira più in fretta, le frequenze salgono e gli intervalli fra simboli si accorciano. La durata dei simboli e le frequenze dei toni cambiano insieme. Wow e flutter sono variazioni nel tempo. Il wow indica oscillazioni più lente, il flutter oscillazioni più rapide. Una stessa riproduzione può contenere entrambe e uno scarto medio.

Un tono stabile aiuta a distinguere questi casi. Se un riferimento nominale di 3.000 Hz viene letto a 3.001,8 Hz, la velocità istantanea risulta maggiore di circa lo 0,06%, a condizione che il clock dell’interfaccia audio e il tono originale siano accurati. Se durante la riproduzione la frequenza sale e scende, il valore medio descrive solo una parte del fenomeno. Per il decoder conta anche il momento preciso in cui cambiano i simboli.

Le misure di laboratorio del wow e del flutter dipendono dalla ponderazione usata e da come vengono rilevati i picchi. La frequenza mostrata da TapeBytes è un aiuto per leggere la propria traccia di riferimento. Se la riporti, indicala come stima della cattura e specifica il tono nominale e le condizioni. Per caratterizzare in modo indipendente la piastra serve una sorgente di misura adatta.

## Quanto si accumula un piccolo errore di velocità

La FSK binaria trasmette un bit per simbolo. A 1.200 bit/s ogni bit dura circa 0,833 ms. Un blocco dati da 1 KiB contiene 8.192 bit, quindi richiede circa 6,83 secondi per la sola trasmissione del contenuto. Se la riproduzione resta più veloce dello 0,06% e il decoder usa il ritmo nominale, l’ultimo bit arriva circa 4,1 ms prima del previsto. È uno spostamento di quasi cinque simboli.

Il conto descrive una lettura che usa un clock fisso per tutto il blocco. Un decoder che si riaggancia o segue il segnale in ingresso può contenere lo scarto. Puoi rifare il calcolo dividendo 8.192 per 1.200 e moltiplicando la durata per 0,0006. Per passare dai secondi al numero d’intervalli, moltiplica il risultato per 1.200. Preambolo e intestazione sono esclusi. La stima serve a capire l’ordine di grandezza dell’errore che si accumula.

Se la finestra di lettura si sposta verso il confine fra due simboli, contiene una parte del tono precedente e una parte del successivo. Lo spostamento di pochi campioni può cambiare quale tono risulta più forte. Questo spiega perché un problema sembri intermittente anche con una velocità media quasi corretta. L’esempio usa la FSK binaria. A parità di bit/s, 4-FSK porta due bit per simbolo e richiede meno simboli al secondo.

![Grafico di uno scarto costante dello 0,06%: da zero a 4,10 ms in un blocco FSK da 6,83 secondi, circa cinque simboli.](https://tapebytes.lucasciacca.com/guide-figures/timing-it.webp)

Esempio calcolato per 1 KiB di dati con FSK binaria a 1.200 bit/s. Il tratteggio marca un simbolo. Il grafico mostra lo scarto costante, separato dalle variazioni di wow e flutter.

## A cosa servono il tono iniziale e il riferimento a 3 kHz

Il tono iniziale permette di stimare uno scarto medio di velocità. TapeBytes può ridimensionare la cattura con un solo rapporto e tentare la lettura a passo fisso. Questo aiuta se tutta la registrazione è allungata o accorciata di una proporzione simile. Le oscillazioni locali richiedono informazioni più frequenti.

Quando in Codifica sono attivi Stereo e Tono di riferimento, TapeBytes scrive i dati a sinistra e un pilota continuo a 3 kHz a destra. Durante la decodifica, i passaggi del pilota per lo zero dal basso verso l’alto segnano i cicli. La loro distanza varia con la registrazione e la riproduzione. Dopo aver verificato il pilota, TapeBytes usa quelle distanze per ricampionare il canale dati su una base temporale corretta. I due canali devono mantenere la relazione temporale che avevano sul nastro.

Un pilota molto debole, distorto, interrotto o miscelato ai dati può fallire i controlli. Imposta Decodifica in base alla registrazione. Mantieni separati i canali per un nastro registrato con il pilota. Se hai registrato in stereo dati, scegli Stereo e lascia il tono di riferimento spento anche in lettura. Il recupero del timing dai toni dei dati funziona anche in questa modalità.

## Come TapeBytes riprova la lettura dai toni dei dati

Quando il tentativo a passo fisso lascia blocchi mancanti, il decoder può usare l’intestazione con CRC valido per rifinire la posizione del primo simbolo dati. A ogni posizione candidata confronta l’energia dei toni attesi. La distanza fra il tono più forte e il secondo dà una misura di confidenza. Una soglia di fondo riduce il peso dei tratti quasi silenziosi.

Il tracciamento aggiorna la posizione di lettura per gruppi di 24 simboli dati. Cerca vicino alla posizione prevista e penalizza gli spostamenti bruschi. La finestra può così muoversi gradualmente mentre cambia la velocità del nastro. Se il CRC del blocco fallisce, il decoder prova fasi iniziali vicine, per esempio uno spostamento di mezzo simbolo, così un aggancio incerto fra intestazione lenta e dati veloci non preclude la lettura.

TapeBytes può anche rileggere un’intestazione danneggiata usando il preambolo alternato e il marcatore di formato noto. Quando ha riconosciuto la disposizione dell’archivio, può cercare vicino alle posizioni previste dei blocchi mancanti. Ogni blocco candidato deve comunque superare il proprio CRC. Alla fine vengono eseguiti i controlli sull’archivio e sui singoli file.

## Come interpretare un recupero riuscito

In una prova di sviluppo di TapeBytes, la prima lettura utile ha trovato 115 blocchi unici su 116. Le copie registrate erano due, ma il conteggio si riferiva alle 116 posizioni distinte di un archivio. Rileggere il blocco mancante con fasi di partenza vicine ha prodotto un blocco con CRC valido. L’archivio finale conteneva tutti i 116 blocchi e ha superato la verifica dei file.

Il caso illustra un errore temporale sul quale un nuovo tentativo è stato utile. Il risultato dipende dalla cattura e dalle condizioni di quella prova. La seconda copia può servire quando una delle due è danneggiata, ma un difetto di registrazione può colpirle entrambe. Una deriva correggibile e una sezione senza più traccia del segnale richiedono rimedi diversi.

Per un confronto registra la modulazione, il numero di copie, la modalità dei canali e il conteggio di blocchi unici. Conserva il WAV generato come riferimento e la cattura originale per ripetere la lettura. Confronta i file verificati con quelli di partenza. Ascoltare toni regolari o vedere una forma d’onda simile offre solo un’indicazione preliminare.

## Come distinguere deriva, saturazione e cadute di segnale

Verifica prima il WAV generato in Decodifica. Se passa, confrontalo con una nuova cattura dalla piastra. Un pilota spostato in modo stabile indica un possibile scarto di velocità. Se il pilota varia gradualmente, il tempo cambia durante la lettura. Picchi appiattiti suggeriscono saturazione. Un calo improvviso del livello, un pilota spezzato o una lunga interruzione possono indicare perdita del segnale. Più cause possono essere presenti insieme.

Prova un’altra cattura con i livelli sotto la saturazione e con i canali instradati separatamente. Se la lettura continua a fallire, registra un breve campione a bitrate inferiore e confronta i file recuperati. Più copie possono offrire un’altra lettura di un blocco danneggiato. Una prova stereo con il riferimento a destra aiuta a separare i problemi di tempo da quelli di livello o di collegamento. Conserva le catture senza normalizzarle, filtrare il rumore o miscelarle in mono.

- Controlla se il WAV generato si decodifica prima di registrarlo.
- Esamina separatamente il monitor e le forme d’onda registrate a sinistra e a destra.
- Valuta le impostazioni confrontando i file verificati e i blocchi unici recuperati.

## Fonti

- [Audio Precision, manuale ATS-1 Access e misure di wow e flutter](https://www.audioprecision.com/fileadmin-ap/technical-library/AP-8211.0043_ATS1-A_Users_Manual.pdf#page=100)
- [GNU Radio, sincronizzazione dei simboli](https://wiki.gnuradio.org/index.php/Symbol_Sync)
- [Dire Wolf, sorgente del demodulatore AFSK](https://github.com/wb2osz/direwolf/blob/master/src/demod_afsk.c)
- [TapeBytes, sorgente del recupero del timing](https://github.com/Silverkron/tapebytes/blob/main/src/assets/fsk-timing.js)

## Guide correlate

- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/)
- [Come funzionano FSK e 4-FSK nell’audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/)
- [Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/)
- [Dati su musicassetta: copie, CRC32, SHA-256 e Reed–Solomon](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/)

[Apri il decoder per musicassetta](https://tapebytes.lucasciacca.com/it/decode/)
