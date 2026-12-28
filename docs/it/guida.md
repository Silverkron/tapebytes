# Registrare e recuperare file da una musicassetta

[Panoramica italiana](README.md) · [Approfondimenti in inglese](../getting-started.md)

## Collegamenti e registrazione

Collega l'uscita stereo LINE OUT del computer o della scheda audio a LINE IN della piastra. Per la lettura, collega LINE OUT della piastra a LINE IN della scheda audio. Mantieni separati i canali. Un ingresso microfono mono non equivale a un ingresso linea stereo.

In Codifica scegli un piccolo file, la durata del lato, FSK 300 e le copie. Mantieni Stereo e Tono di riferimento per la modalità predefinita. Controlla la durata stimata e genera il WAV.

In Studio usa il file appena generato o scegli **Apri un WAV**. Se l’uscita manca, usa **Aggiorna** e concedi l’accesso audio se richiesto. Riproduci il tono di calibrazione e regola il livello sulla piastra senza saturare.

Supera il tratto iniziale non magnetico, premi REC sulla piastra e scegli **Riproduci WAV**. Dopo tre secondi TapeBytes fa partire l’audio.

![Studio TapeBytes con WAV pronto e controlli di calibrazione; interfaccia inglese](../assets/studio.jpg)

## Acquisizione e verifica

Decodifica elenca gli ingressi disponibili all’apertura. Se manca la scheda, usa **Aggiorna ingressi** e concedi il permesso se richiesto. Con un WAV FSK senza riferimento, TapeBytes può seguire i cambi di velocità, riprovare la fase di partenza e cercare le intestazioni mancanti.

Riavvolgi, apri Decodifica e scegli l'ingresso corretto. Abilita il monitor e controlla L/R. L'autodetect legge il numero di canali dichiarati dal dispositivo, non riconosce automaticamente il tono. Imposta il riferimento in base alla registrazione, avvia l'acquisizione e premi PLAY sulla piastra. Ferma e decodifica, oppure attendi Auto stop.

Per una registrazione fatta in Audacity, importa il WAV non elaborato dalla sorgente file. Non convertire in MP3 e non sommare i canali. Scarica solo i file verificati e conserva gli originali.

## Auto stop e segnali consecutivi

Auto stop è attivo con attesa di un secondo. Per cinque segnali separati da due secondi, scegli cinque secondi oppure disattivalo: potrai acquisire tutta la sequenza. Il decoder recupera gli archivi completi nei formati a blocchi attuali. Non riparte automaticamente dopo uno stop e non garantisce l'inventario degli archivi danneggiati.

## Provare il prototipo C60 DQPSK

In **Codifica**, apri **Prototipo C60 · dati stereo** e prepara i file. Puoi usare la prova deterministica da 2 MB. Registra ogni WAV scaricato sul lato corrispondente e acquisisci la riproduzione in WAV stereo. In **Decodifica → Da file**, importa i lati nell’ordine che preferisci. TapeBytes verifica l’intero archivio prima di mostrare i file. [Dettagli su compressione, capacità e correzione degli errori, in inglese](../audio-modes.md#experimental-c60-prototype).

## Problemi frequenti

- **Scoppiettio:** controlla frequenza di campionamento e clock della scheda. Su macOS usa Configurazione MIDI Audio; prova ingresso e uscita entrambi a 48 kHz, poi riabilita l'ingresso. Se persiste, controlla driver, USB e saturazione. Non è sempre un problema di frequenza.
- **Nessun segnale:** verifica dispositivo, collegamenti, PLAY e livelli; confronta con il WAV originale.
- **Riferimento non valido:** deve essere sul destro, separato dai dati. Se hai registrato senza riferimento, togli la spunta.
- **Un solo canale:** controlla cosa espone la scheda al browser. Un segnale stereo dati con copia singola può richiedere entrambi i canali.
- **Playback diverso:** il monitor riproduce solo il sinistro; l'acquisizione stereo conserva entrambi.
- **Stop anticipato:** aumenta l'attesa. Fruscio elevato può invece impedire lo stop automatico.
- **CRC/SHA non validi:** non ignorare l'errore; prova una nuova acquisizione, livelli migliori, velocità inferiore o più copie.

La correzione della velocità può aiutare con il sincronismo. Se tutte le copie di un blocco sono danneggiate, prova una nuova acquisizione e conserva il WAV originale per il confronto.

L'acquisizione richiede HTTPS o localhost e permesso audio. Selezione dell'uscita e dispositivi dipendono dal browser. Per una segnalazione indica sistema, browser, piastra, scheda, frequenza, modalità, copie e se il WAV originale funziona. [Problemi tecnici completi, in inglese](../troubleshooting.md).
