<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/

Dati su musicassetta: guida e capacità — TapeBytes

Scopri come registrare e recuperare file da una musicassetta, stimare la capacità di C60 e C90 e scegliere tra FSK e DQPSK stereo sperimentale.

MANUALE / PRIMA DI REGISTRARE

# Come salvare dati su musicassetta

## Guide tecniche

- [Come TapeBytes trasforma un file in audio per cassetta](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/) Segui un file di testo mentre TapeBytes lo trasforma in un WAV da registrare su cassetta. Scopri cosa trasportano i toni e prova a recuperare il file.

- [Formato WAV e PCM: dai campioni digitali all’audio per cassetta](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/) Scopri che cosa significano 48 kHz e 16 bit e perché un piccolo file di testo produce un WAV molto più grande.

- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/) Prova a recuperare un file da un WAV. Scopri che cosa cerca TapeBytes nell’audio e cosa significa quando manca un blocco.

- [Quanti dati contiene una musicassetta C60 o C90?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/) Stima quanti dati entrano su un lato o su tutta una C60 o C90 e come cambia il risultato con due canali o più copie.

- [Come funzionano FSK e 4-FSK nell’audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/) Segui una sequenza di bit trasformata in toni e scopri come FSK e 4-FSK cambiano la velocità dei dati sul nastro.

- [Perché la velocità del nastro conta per il recupero dei dati](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/) Scopri perché una lieve variazione della velocità del nastro può far perdere dati e come TapeBytes prova a recuperarli.

- [Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/) Scopri che cosa viaggia sui canali destro e sinistro in Mono, Stereo con riferimento e Dati stereo. Riconosci le pause previste.

- [Come TapeBytes recupera e verifica i dati su musicassetta](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/) Scopri a cosa servono le copie, come TapeBytes verifica il file recuperato e quando Reed–Solomon può riparare pezzi mancanti.

- [Che cos’è Reed–Solomon e come recupera i dati mancanti](https://tapebytes.lucasciacca.com/it/guide/codice-reed-solomon/) Una spiegazione di Reed–Solomon con esempi di pacchetti, QR code e cassette, diagrammi di recupero e librerie per sette ambienti.

- [Come funziona il prototipo DQPSK stereo di TapeBytes per C60](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/) Scopri come funziona il prototipo C60 in DQPSK, perché stima circa 4,28 MB su una cassetta e come verificarlo sulla tua piastra.

## La tua prima conversione completa di andata e ritorno

- In Codifica scegli un file piccolo. Per la prima prova puoi lasciare le impostazioni già selezionate.
- Genera il WAV. Usa «Verifica questo WAV» per controllare che il file si recuperi prima di registrarlo.
- In Studio regola il livello. Premi REC sulla piastra, avvia la riproduzione e lasciala andare fino alla fine.
- Riavvolgi la cassetta. In Decodifica acquisisci il suono della piastra o apri il WAV che hai già acquisito. Scarica il file una volta verificato.

### Come viaggiano i file nell’audio

TapeBytes trasforma i file in toni e li salva in un WAV. Durante il recupero legge quei toni, rimette insieme i dati e controlla i file prima di farteli scaricare.

I dati sono a sinistra. Il tono continuo a destra aiuta a seguire la velocità del nastro. Per usare entrambi i canali per i dati, disattiva Tono di riferimento.

Per Mono usa una sola traccia isolata. In Dati stereo, con una copia servono entrambe le tracce. Con due copie, una traccia intera può bastare se tutti i suoi blocchi sono leggibili. Per usare il tono di riferimento servono entrambi i canali.

### Elaborazione locale

File e audio restano in questa scheda. Nessun account o caricamento dei file su server. Il sito integra Google Tag Manager. I permessi per i dispositivi audio vengono richiesti solo quando usi i relativi controlli. Per l’ingresso audio servono un browser compatibile e HTTPS o localhost.

## Recuperare i file quando cambia la velocità del nastro

Una piastra può riprodurre il nastro leggermente più in fretta o più piano. Un tono continuo sul canale destro aiuta TapeBytes a seguire la velocità. In sua assenza, TapeBytes può cercare la posizione giusta nei toni dei dati.

### Limiti pratici

Una piastra può attenuare i toni più acuti o perdere il segnale in un tratto di nastro. Parti da una registrazione breve e controlla il file recuperato prima di usare un lato intero.

### Controlla i collegamenti

Mantieni separati i canali sinistro e destro. Allinea le frequenze di ingresso e uscita nelle impostazioni audio ed evita di mescolare il monitoraggio diretto con la riproduzione. Con Fast Track Pro, imposta Mix su PB durante la registrazione.

### Scoppiettii o riferimento assente?

Se senti scoppiettii, controlla prima il livello e i collegamenti. Poi verifica che l’ingresso e l’uscita della scheda audio siano a 48 kHz, cioè 48.000 misure del segnale al secondo. Su macOS puoi farlo in Configurazione MIDI Audio. Dopo il cambio, spegni e riattiva l’ingresso in TapeBytes e prova un’altra cattura.

### Animazioni e accessibilità

Le animazioni delle operazioni seguono l’avanzamento reale. Gli indicatori usano il segnale audio. Il movimento ridotto disattiva le animazioni decorative; le schede nascoste fermano gli aggiornamenti visivi.

L’introduzione indica il sito per il recupero: tapebytes.lucasciacca.com. Includila per riconoscere il contenuto della registrazione anche in futuro.

## Quanti dati può contenere una musicassetta?

Una C60 offre 30 minuti per lato e una C90 ne offre 45. Con due canali dati a 2.400 bit/s ciascuno, TapeBytes stima su una C90 circa 1,19 MB di archivio per lato con una copia, o 595 kB con due. Usa Codifica per vedere la durata dei tuoi file con le impostazioni scelte.

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)

## Quale attrezzatura serve?

Per una prova su nastro, usa un registratore stereo con ingresso e uscita di linea e collegalo al computer. Un’interfaccia audio USB può fornire queste porte. Puoi provare la generazione e il recupero del WAV anche senza questa attrezzatura.

## Posso decodificare qualsiasi registrazione su cassetta?

TapeBytes legge il proprio formato dati, incluse le versioni precedenti supportate. Non è un decoder generico per nastri Commodore, ZX Spectrum o Kansas City Standard, né uno strumento per digitalizzare registrazioni musicali. Inizia con un piccolo file e verifica registrazione e recupero completi sulla tua attrezzatura.

## Il prototipo C60 per usare più spazio

Il prototipo C60 è una modalità sperimentale che usa entrambi i canali per trasmettere più dati. Alla velocità di 6.000 bit/s per canale, il software stima circa 4,28 MB impacchettati sui due lati. La prova sulla tua piastra serve per misurare quanto riesci a recuperare.

In Codifica apri il prototipo C60. Se scarichi due WAV, registra il primo sul lato A e il secondo sul lato B. Puoi aprire le catture dei due lati in Decodifica in qualsiasi ordine. TapeBytes verifica il contenuto quando ha tutti i pezzi necessari.

[Apri il decoder per musicassetta](https://tapebytes.lucasciacca.com/it/decode/)
[Consulta la documentazione tecnica](https://github.com/Silverkron/tapebytes/blob/main/docs/README.md)
