<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/

Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta — TapeBytes

Scopri cosa registrano i canali sinistro e destro in TapeBytes e quando scegliere stereo dati, riferimento a 3 kHz oppure mono.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta

TapeBytes può scrivere i dati a sinistra con un riferimento a 3 kHz a destra, distribuire i blocchi su entrambi i canali oppure usare un solo canale isolato. Scegli la modalità in base ai collegamenti disponibili e all’obiettivo della prova: riferimento separato, più spazio per i dati o compatibilità con un ingresso mono.

## In questa guida

- [Che cosa registra TapeBytes a sinistra e a destra](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/#section-1)
- [Come conservare i due canali nella registrazione e nella cattura](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/#section-2)
- [Come una o più copie si distribuiscono sui due canali](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/#section-3)
- [Perché a volte il destro resta in silenzio](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/#section-4)
- [Quale modalità provare per prima](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/#section-5)

## Che cosa registra TapeBytes a sinistra e a destra

Stereo con il riferimento attivo è l’impostazione predefinita. Il decoder dispone così di un pilota continuo accanto ai dati. Stereo con il riferimento disattivato assegna entrambi i canali ai blocchi dello stesso archivio. Mono usa un solo flusso dati ed è adatto a una piastra mono o a un’interfaccia che espone un solo ingresso utilizzabile.

Modalità dei canali, modulazione e numero di copie sono scelte distinte. La modalità stabilisce dove vanno i segnali. Il profilo FSK o 4-FSK sceglie i toni che rappresentano i simboli e il ritmo di trasmissione. Il numero di copie stabilisce quante volte vengono scritti i blocchi dell’archivio. Il formato WAV stereo indica che il file ha due canali. Il loro contenuto dipende dalle impostazioni con cui è stato generato e registrato.

Per il primo tentativo di decodifica usa la modalità della registrazione. Una cattura stereo può contenere un pilota, due serie di blocchi dati o un segnale utile su un lato solo. Il rilevamento automatico si basa sul numero di canali dichiarato dal dispositivo. La scelta di come interpretarli resta esplicita.

| Modalità | Canale sinistro | Canale destro | Quando usarla |
| --- | --- | --- | --- |
| Stereo con riferimento | Dati | Pilota continuo a 3 kHz | Conservare una traccia di sincronismo separata |
| Stereo dati | Blocchi dati | Altri blocchi dello stesso archivio | Usare entrambe le tracce per i dati |
| Mono | Un solo flusso dati | Nessun secondo flusso registrato | Usare un canale audio isolato |

## Come conservare i due canali nella registrazione e nella cattura

Per registrare collega l’uscita di linea del computer o dell’interfaccia all’ingresso di linea della piastra. Per recuperare i dati collega l’uscita della piastra a un ingresso stereo o a due ingressi dell’interfaccia mappati separatamente. Controlla che il dispositivo dichiari due canali e che sinistra e destra siano distinguibili nel WAV acquisito. Un connettore stereo da solo non garantisce che l’adattatore, l’interfaccia e il sistema operativo forniscano due tracce separate.

Disattiva la somma in mono nell’hardware e nel sistema. Sommando due canali dati si sovrappongono simboli che possono trasportare toni diversi nello stesso istante. Sommando dati e pilota, il riferimento entra invece nel canale che il decoder usa per riconoscere i simboli. Per una prova mono usa una registrazione con un solo canale o estrai una traccia isolata da una cattura stereo.

TapeBytes conserva entrambi i canali quando acquisisce da un ingresso stereo. Il controllo Playback ascolta il sinistro, quindi l’audio riprodotto per il monitoraggio può effettivamente contenere solo il lato dati. Controlla i due indicatori o le forme d’onda del WAV registrato per diagnosticare l’instradamento. In modalità Mono, Decodifica legge il sinistro di un file stereo. Se vuoi provare il solo destro, estrailo prima come WAV mono.

## Come una o più copie si distribuiscono sui due canali

Con una copia e la modalità stereo dati, il codec assegna i blocchi successivi ai canali alternati e scrive le coppie in parallelo quando possibile. Se l’archivio è composto da più blocchi, ciascun canale può contenere soltanto una parte dell’archivio. Conserva entrambi per il recupero completo. Se l’archivio ha un solo blocco, è normale che la seconda traccia rimanga silenziosa durante lo slot dati.

Con due copie lo stesso blocco compare sul canale opposto e in un momento diverso. Il decoder può così raccogliere blocchi validi da entrambe le tracce e dalle due registrazioni dello stesso blocco. Anche un canale isolato e completo può contenere tutto l’archivio, purché contenga una copia leggibile di ogni blocco con la corrispondente intestazione.

Tre o cinque copie usano coppie di turni più un turno aggiuntivo. Le copie occupano tempo su nastro e offrono un’altra lettura quando un blocco si danneggia. In modalità con riferimento, tutte le ripetizioni dei dati rimangono a sinistra. Il canale destro aiuta la sincronizzazione e non ospita una seconda versione di quei blocchi. Scegli modalità e copie in Codifica quando confronti le durate.

## Perché a volte il destro resta in silenzio

Quando restano tre blocchi A, B e C, il formato stereo originale può scrivere A e B insieme, poi occupare uno slot con il solo C su un canale. Con due copie C può comparire da solo prima su una traccia e poi sull’altra. I tratti quieti sull’altra traccia fanno parte della disposizione. Anche gli intervalli prima delle intestazioni o agli estremi della registrazione possono apparire come brevi silenzi.

TapeBytes usa la disposizione incrociata TVBLK005 quando distribuire gli ultimi tre blocchi in tre slot a coppie accorcia la registrazione. I pedici in tabella distinguono la prima e la seconda copia. Le due copie di ogni blocco mantengono canali e tempi diversi. Se un blocco è più corto del suo compagno, un canale può comunque terminare prima all’interno dello slot.

Per rifare il confronto usa un archivio già impacchettato da 2.828 byte, FSK 1.200 bit/s, due copie e nessuna introduzione vocale. Il calcolo della durata restituisce circa 30,70 secondi per TVBLK004 e 25,90 secondi per TVBLK005. Con 2.200 byte impacchettati e le stesse impostazioni, l’ultimo blocco è abbastanza corto da rendere conveniente la disposizione originale, che dura circa 22,32 secondi. Questi valori sono durate del segnale generato. La recuperabilità dipende anche da nastro, piastra e cattura.

| Slot | Sinistra | Destra |
| --- | --- | --- |
| 1 | A₁ | B₁ |
| 2 | B₂ | C₁ |
| 3 | C₂ | A₂ |

![Due disposizioni stereo degli stessi tre blocchi. TVBLK004 lascia un canale inattivo negli ultimi intervalli e dura 30,70 secondi. TVBLK005 incrocia le copie in tre intervalli accoppiati e dura 25,90 secondi.](https://tapebytes.lucasciacca.com/guide-figures/stereo-it.webp)

Entrambi gli schemi provengono dal codec per un archivio da 2.828 byte con due copie a 1.200 bit/s per canale. I blocchi A, B e C mantengono entrambe le copie. In questo esempio si risparmiano 4,80 secondi.

## Quale modalità provare per prima

Per la prima prova sulla piastra usa un file piccolo e l’impostazione stereo con riferimento. Genera il segnale, verifica il WAV generato e poi registralo e acquisiscilo. Questo distingue un problema di software o impostazioni da un’interruzione introdotta lungo il percorso di registrazione. Passa a stereo dati se hai due canali puliti e vuoi misurare quanto spazio in più ottieni per il contenuto. Usa Mono quando puoi registrare e recuperare un solo canale isolato.

Durante il recupero, verifica prima cosa è stato effettivamente registrato. Se il pilota a 3 kHz richiesto manca o non è valido, TapeBytes può tentare la lettura dai canali dati disponibili. L’archivio viene restituito solo se i blocchi necessari sono ancora leggibili e i controlli riescono. Un mix mono, un ingresso destro scollegato o una cassetta registrata senza il tono possono dare sintomi simili.

Prima di registrare un lato intero fai una piccola prova con la modalità e il numero di copie scelti. Misura la durata generata, osserva i canali nella cattura e aspetta la verifica completa. Se lo stesso silenzio compare anche nel WAV originale, la disposizione dei blocchi può spiegarlo. Se compare soltanto dopo la cattura, controlla il canale d’ingresso, i cavi, la piastra e il livello di registrazione.

- Scegli stereo con riferimento per mantenere una traccia di sincronismo dedicata.
- Scegli stereo dati se hai entrambe le tracce disponibili e vuoi ridurre la durata a parità di contenuto.
- Scegli mono per una traccia isolata. Conserva comunque il WAV stereo originale quando fai prove di recupero.

## Fonti

- [Manuale di Audacity, registrazione con piastre per cassette USB](https://manual.audacityteam.org/man/recording_with_usb_turntables.html)
- [TapeBytes, codice del layout e della disposizione a blocchi](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [TapeBytes, modalità stereo dati e riferimento](https://github.com/Silverkron/tapebytes/blob/main/docs/audio-modes.md)

## Guide correlate

- [Wow e flutter su musicassetta: come recuperare il clock dei dati](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/)
- [Quanti dati contiene una musicassetta C60 o C90?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/)
- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/)
- [Dati su musicassetta: copie, CRC32, SHA-256 e Reed–Solomon](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
