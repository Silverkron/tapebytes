<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/

Dati su musicassetta: guida e capacità — TapeBytes

Scopri come registrare e recuperare file da una musicassetta, stimare la capacità di C60 e C90 e scegliere tra FSK e DQPSK stereo sperimentale.

MANUALE / PRIMA DI REGISTRARE

# Come salvare dati su musicassetta

## Guide tecniche

- [Come codificare file digitali in audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/) Segui un file in TapeBytes, dai byte e metadati ai toni FSK e al WAV da registrare. Un esempio riproducibile mostra come verificare il recupero.

- [Formato WAV e PCM: dai campioni digitali all’audio per cassetta](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/) Scopri come TapeBytes scrive il PCM in un WAV RIFF, cosa significano 48 kHz e 16 bit e come verificare le dimensioni con un file reale.

- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/) Scopri come TapeBytes trova le intestazioni, demodula i toni FSK, recupera i blocchi e verifica i file. Interpreta il risultato di una decodifica incompleta.

- [Quanti dati contiene una musicassetta C60 o C90?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/) Calcola quanti byte puoi registrare su una C60 o C90 con TapeBytes. Confronta capacità per lato, numero di copie e canali dati in 4-FSK.

- [Come funzionano FSK e 4-FSK nell’audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/) Scopri come FSK e 4-FSK trasformano i bit in toni. Confronta baud, bit/s e campioni PCM dei profili TapeBytes con un esempio di codifica di un byte.

- [Wow e flutter su musicassetta: come recuperare il clock dei dati](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/) Scopri come le variazioni di velocità spostano i simboli FSK e come TapeBytes recupera i blocchi con pilota a 3 kHz, timing adattivo e CRC.

- [Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/) Scopri cosa registrano i canali sinistro e destro in TapeBytes e quando scegliere stereo dati, riferimento a 3 kHz oppure mono.

- [Dati su musicassetta: copie, CRC32, SHA-256 e Reed–Solomon](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/) Scopri come TapeBytes verifica i blocchi con CRC32 e i file con SHA-256, quando usa le copie FSK e quando ricostruisce i blocchi con Reed–Solomon.

- [Come funziona il prototipo DQPSK stereo di TapeBytes per C60](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/) Scopri il prototipo C60 di TapeBytes: DQPSK stereo, toni pilota, riparazione Reed–Solomon e circa 4,28 MB di capacità calcolata.

## La tua prima conversione completa di andata e ritorno

- In Codifica scegli file, modulazione e ridondanza. Il riferimento sul canale destro è già attivo.
- Genera il WAV stereo: dati a sinistra, riferimento a 3 kHz a destra. L’introduzione vocale è facoltativa.
- In Studio usa il WAV generato o aprine uno salvato. Calibra il livello, premi REC sulla piastra e avvia il conto alla rovescia.
- In Decodifica acquisisci entrambi i canali oppure apri il WAV registrato. Imposta i canali in base alla registrazione e scarica i file dopo la verifica.

### Formati di registrazione FSK e 4-FSK

TapeBytes legge TVFSK001/002 e TVBLK003–005. La modalità dati stereo usa entrambi i canali. TVBLK005 incrocia le ultime copie quando accorcia la registrazione. Ogni archivio e file recuperato deve superare i controlli di integrità.

Riferimento attivo: dati a sinistra, riferimento a 3 kHz a destra. Disattivalo per usare entrambi i canali per i dati. Con due copie, i blocchi si incrociano tra i canali in momenti diversi; la capacità è simile a quella di un canale dati.

Ingresso mono: collega un singolo canale isolato, mai la somma S + D. Dati stereo ×1 richiede entrambi i canali; con ×2 ogni canale completo contiene tutti i blocchi. La correzione con riferimento richiede stereo. Senza, puoi leggere il canale dati sinistro disattivando la correzione. La nuova modalità dati stereo va ancora verificata sulla piastra.

### Elaborazione locale

File e audio restano in questa scheda. Nessun account o caricamento dei file su server. Il sito integra Google Tag Manager. I permessi per i dispositivi audio vengono richiesti solo quando usi i relativi controlli. Per l’ingresso audio servono un browser compatibile e HTTPS o localhost.

## Recuperare i file quando cambia la velocità del nastro

Il riferimento separato a 3 kHz aiuta a seguire la velocità del nastro. In sua assenza il decoder FSK può rileggere i blocchi mancanti con timing adattivo, provare fasi di partenza vicine e cercare le intestazioni perse.

### Limiti pratici

Le velocità più alte richiedono un segnale più pulito. Saturazione e cadute di segnale possono danneggiare tutte le copie di un blocco. Verifica una registrazione della tua piastra prima di farci affidamento.

### Controlla i collegamenti

Mantieni separati i canali sinistro e destro. Allinea le frequenze di ingresso e uscita nelle impostazioni audio ed evita di mescolare il monitoraggio diretto con la riproduzione. Con Fast Track Pro, imposta Mix su PB durante la registrazione.

### Scoppiettii o riferimento assente?

Lo scoppiettio può dipendere dalla frequenza di campionamento impostata per la scheda audio, soprattutto se ingresso, uscita e motore audio del browser non sono allineati. Su macOS apri Configurazione MIDI Audio, seleziona la scheda e imposta ingresso e uscita a 48.000 Hz (48 kHz), la frequenza usata da TapeBytes per i WAV. Poi disabilita e riabilita l’ingresso in TapeBytes per ricreare il collegamento audio. Questa impostazione è distinta dalla frequenza del tono di riferimento (3 kHz). Se il problema persiste, controlla livelli, collegamenti e driver e confronta un’acquisizione con Audacity. Il riferimento non può ripristinare campioni audio mancanti.

### Animazioni e accessibilità

Le animazioni delle operazioni seguono l’avanzamento reale. Gli indicatori usano il segnale audio. Il movimento ridotto disattiva le animazioni decorative; le schede nascoste fermano gli aggiornamenti visivi.

L’introduzione indica il sito per il recupero: tapebytes.lucasciacca.com. Includila per riconoscere il contenuto della registrazione anche in futuro.

## Quanti dati può contenere una musicassetta?

Una C60 dura 30 minuti per lato e una C90 ne dura 45. Su una C90 con 4-FSK a 2.400 bit/s per canale, usando entrambi i canali per i dati, l’archivio può occupare circa 1,19 MB per lato con una copia o 595 kB con due. I metadati dei file e la voce riducono lo spazio disponibile. Usa la stima di Codifica per i tuoi file.

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)

## Quale attrezzatura serve?

Un registratore stereo con ingresso e uscita di linea, cavi adatti e un computer con ingresso e uscita audio stereo. Puoi usare un’interfaccia audio USB per i collegamenti. Per una prima verifica del software, genera un WAV e verificalo direttamente in Decodifica prima di registrare una cassetta.

## Posso decodificare qualsiasi registrazione su cassetta?

TapeBytes legge il proprio formato dati, incluse le versioni precedenti supportate. Non è un decoder generico per nastri Commodore, ZX Spectrum o Kansas City Standard, né uno strumento per digitalizzare registrazioni musicali. Inizia con un piccolo file e verifica registrazione e recupero completi sulla tua attrezzatura.

## DQPSK stereo sperimentale per C60

La modalità DQPSK offre 4.800 o 6.000 bit/s per canale. A 6.000 bit/s il calcolo del software stima circa 4,28 MB di dati impacchettati sui due lati di una C60 nominale. Usa toni pilota e correzione Reed–Solomon. Verifica capacità e recupero sulla tua piastra.

In Codifica apri il prototipo C60 e prepara i file. Registra ogni WAV scaricato sul proprio lato, poi importa le catture in Decodifica nell’ordine che preferisci. I file vengono resi disponibili dopo la verifica dell’intero archivio.

[Apri il decoder per musicassetta](https://tapebytes.lucasciacca.com/it/decode/)
[Consulta la documentazione tecnica](https://github.com/Silverkron/tapebytes/blob/main/docs/README.md)
