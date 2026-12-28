<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/

Dati su musicassetta: copie, CRC32, SHA-256 e Reed–Solomon — TapeBytes

Scopri come TapeBytes verifica i blocchi con CRC32 e i file con SHA-256, quando usa le copie FSK e quando ricostruisce i blocchi con Reed–Solomon.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Dati su musicassetta: copie, CRC32, SHA-256 e Reed–Solomon

TapeBytes verifica la registrazione su più livelli. CRC32 aiuta a scartare i blocchi danneggiati, SHA-256 controlla i file recuperati e il metodo di recupero dipende dal formato. La FSK standard può prendere un blocco valido da un’altra copia. Il DQPSK sperimentale può ricostruire blocchi mancanti usando quelli di riparazione.

## In questa guida

- [Il conteggio riguarda i blocchi unici dell’archivio](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/#section-1)
- [Che cosa controlla CRC32 sulla cassetta](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/#section-2)
- [A che cosa serve SHA-256 al termine del recupero](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/#section-3)
- [Come si usano le copie nella FSK standard](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/#section-4)
- [Come funziona la riparazione Reed–Solomon del DQPSK](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/#section-5)
- [Una prova ripetibile per la tua piastra](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/#section-6)

## Il conteggio riguarda i blocchi unici dell’archivio

TapeBytes impacchetta i file in un archivio e lo trasmette in blocchi numerati. Un blocco dati FSK può portare fino a 1 KiB di contenuto dell’archivio. Un tratto danneggiato del nastro può alterare l’intestazione, singoli simboli o tutta una sezione. L’indice permette al decoder di sapere dove va un blocco valido, anche quando lo trova sull’altro canale o in un turno successivo.

L’avanzamento conta le diverse posizioni dell’archivio recuperate. Per esempio, un archivio di 116 blocchi registrato in due copie richiede comunque 116 blocchi distinti. Se il blocco 12 risulta valido due volte, rimane una sola posizione recuperata. Se entrambe le letture del blocco 13 falliscono, a quel punto dell’archivio rimane un vuoto.

Si parla di cancellazione, o erasure, quando si conosce la posizione di un blocco mancante oppure inutilizzabile. Il decoder può trattare così un blocco che non supera un controllo o il cui frame non viene trovato nella posizione attesa. Conoscere quali posizioni mancano permette alla modalità DQPSK di tentare la ricostruzione all’interno di ciascun gruppo.

## Che cosa controlla CRC32 sulla cassetta

Il controllo ciclico di ridondanza ricava un valore dai byte che deve proteggere. Il lettore ripete il calcolo e confronta i risultati. In FSK TapeBytes usa CRC32 sulle intestazioni e sul contenuto dei blocchi. Il controllo dell’intestazione tutela le informazioni necessarie per interpretare la registrazione, come l’indice e la lunghezza. Il controllo sul contenuto riguarda i byte letti dal segnale dati.

Se il CRC dei dati fallisce, TapeBytes può riprovare il timing, spostare la fase di partenza o cercare lo stesso indice in una ripetizione successiva. Il controllo serve per decidere se accettare la lettura. Una sequenza di toni plausibile o un’intestazione riconosciuta da sole non bastano. Dopo aver unito i blocchi in ordine, il decoder FSK verifica anche il CRC dell’archivio.

Nel DQPSK sperimentale il modem controlla l’intestazione del frame e i byte del blocco. Se l’intestazione è valida ma il contenuto fallisce il CRC, il decoder può contare il blocco come mancante. Il lato ricostruito deve poi passare il proprio CRC. I controlli trasformano così i problemi della forma d’onda in decisioni sui singoli blocchi.

## A che cosa serve SHA-256 al termine del recupero

Quando crea l’archivio, TapeBytes calcola il digest SHA-256 di ciascun file originale e lo registra nei metadati. SHA-256 produce 256 bit, di solito visualizzati come 64 caratteri esadecimali. Dopo la ricostruzione, TapeBytes calcola il digest di ogni file recuperato e lo confronta con il valore registrato. Nella modalità sperimentale verifica i file dopo la decompressione e controlla anche il digest dell’archivio impacchettato dopo il ricongiungimento dei lati.

Il controllo del file lavora a un livello diverso dal CRC dei blocchi. Un singolo blocco valido può appartenere a un archivio ancora incompleto. Il digest ti dà anche un valore da confrontare con quello calcolato in modo indipendente sul file di partenza. Per questa prova verifica i contenuti del file originale e di quello estratto. Fare l’hash del WAV generato e di quello riprodotto confronta due segnali registrati che possono differire pur consegnando gli stessi file.

I controlli verificano la coerenza con quanto registrato nell’archivio. Riservatezza e provenienza autenticata richiedono protezioni separate. Conserva a parte l’originale e il digest se vuoi ripetere il confronto in seguito.

## Come si usano le copie nella FSK standard

La FSK standard permette di impostare 1, 2, 3 o 5 copie. Ogni ripetizione invia di nuovo i blocchi dell’archivio. In stereo dati, le coppie di copie dello stesso blocco occupano canali opposti e posizioni temporali diverse. In stereo con riferimento, le ripetizioni dei dati restano tutte a sinistra mentre il destro porta il pilota.

Supponi che la prima lettura trovi A e C validi ma che B fallisca il CRC. Se il secondo turno offre un B valido, TapeBytes completa l’archivio usando A, B e C. Il decoder raggruppa i blocchi validi per archivio e sceglie una lettura valida per ogni indice. Se nessuna copia registrata di B risulta leggibile, la FSK standard non dispone di un blocco di riparazione per derivare B da A e C.

Le copie occupano tempo su nastro. Se una caduta di segnale è limitata a una zona, le posizioni alternative possono fare la differenza. Valuta il compromesso contando file verificati e blocchi unici recuperati, con catture confrontabili. Un difetto persistente o la perdita di un intero canale può colpire più letture.

## Come funziona la riparazione Reed–Solomon del DQPSK

Il DQPSK stereo sperimentale aggiunge 8 blocchi di riparazione per ogni gruppo di massimo 64 blocchi dati. Usa un codice di cancellazione Reed–Solomon sistematico: trasmette direttamente i blocchi originali e aggiunge combinazioni dei dati del gruppo. Un gruppo completo ha 72 blocchi trasmessi. Se ne rimangono 64 validi, fra dati e riparazioni, è possibile ricostruire i dati mancanti del gruppo.

Contano i blocchi di riparazione effettivamente leggibili. Per esempio, per cinque blocchi dati mancanti servono almeno cinque blocchi di riparazione validi. Se mancano cinque blocchi dati e quattro di riparazione, le riparazioni disponibili sono soltanto quattro e il recupero del gruppo non basta. Un gruppo può tollerare fino a otto blocchi mancanti o rifiutati in totale, a condizione che rimangano abbastanza blocchi validi nello stesso gruppo.

Il codificatore alterna i blocchi di un massimo di quattro gruppi, in modo che posizioni vicine sul nastro possano appartenere a gruppi diversi. Una caduta di segnale circoscritta può quindi colpire meno blocchi in ciascun gruppo. Un’interruzione lunga o la perdita di un canale stereo può superare il budget di uno o più gruppi. Prima di assemblare l’archivio, il decoder verifica il lato ricostruito.

| Blocchi dati mancanti | Blocchi di riparazione validi | Risultato nel gruppo |
| --- | --- | --- |
| 0 | da 0 a 8 | I blocchi originali sono già sufficienti |
| 5 | almeno 5 | I cinque blocchi si possono ricostruire |
| 5 | 4 | Manca un blocco di riparazione valido |
| 9 | 8 | La perdita supera il budget del gruppo |

![Confronto tra ripetizione FSK e riparazione DQPSK. FSK sceglie la copia integra del blocco. Nell’esempio Reed–Solomon la parità ricostruisce quattro pacchetti dati mancanti.](https://tapebytes.lucasciacca.com/guide-figures/redundancy-it.webp)

L’esempio usa un gruppo completo di 64 pacchetti dati e otto pacchetti di riparazione. Per recuperare i pacchetti mancanti deve restare abbastanza parità valida nello stesso gruppo. Seguono comunque i controlli dell’archivio e dei file.

## Una prova ripetibile per la tua piastra

Parti da un file sintetico piccolo e conserva il digest originale. Genera un WAV nel formato scelto e verifica prima il recupero diretto. Registralo, acquisisci un WAV separato e decodifica quella cattura. Annota bitrate, modalità, numero di copie o blocchi riparati e conteggio di blocchi unici. Conserva i due WAV per ritentare la lettura in seguito senza cambiare più variabili insieme.

Per verificare le copie FSK in software, elimina da un WAV valido una sola occorrenza di un blocco e lascia intatta l’altra. Confronta il risultato con una seconda modifica che rimuove entrambe le occorrenze. I test del DQPSK cancellano frame dal WAV generato, recuperano i lati e confrontano i byte dei file originali. Comprendono anche un caso che supera la quantità di riparazioni disponibili. Questi sono esperimenti controllati sul software.

Una prova su cassetta descrive il risultato per quella piastra, quel nastro e quel collegamento. Se il problema si ripete nello stesso punto, conserva la cattura e controlla entrambi i canali. Una cattura più pulita o una nuova registrazione più lenta può aiutare più di un numero maggiore di copie, se la distorsione del segnale è continua.

## Fonti

- [NIST, standard SHA-256 in FIPS 180-4](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)
- [IETF, schemi di correzione Reed–Solomon](https://datatracker.ietf.org/doc/html/rfc5510)
- [TapeBytes, controlli FSK e copie dei blocchi](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [TapeBytes, riparazione di cancellazioni e verifica dei lati](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)

## Guide correlate

- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/)
- [Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/)
- [Wow e flutter su musicassetta: come recuperare il clock dei dati](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/)
- [Come funziona il prototipo DQPSK stereo di TapeBytes per C60](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
