<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/

Come funzionano FSK e 4-FSK nell’audio per musicassetta — TapeBytes

Scopri come FSK e 4-FSK trasformano i bit in toni. Confronta baud, bit/s e campioni PCM dei profili TapeBytes con un esempio di codifica di un byte.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Come funzionano FSK e 4-FSK nell’audio per musicassetta

La FSK, o modulazione a spostamento di frequenza, rappresenta i simboli digitali con toni a frequenze diverse. La FSK binaria usa due toni e trasporta un bit per simbolo. La 4-FSK ne usa quattro e trasporta due bit per simbolo. In TapeBytes, la 4-FSK a 2.400 bit/s usa lo stesso numero di simboli al secondo della FSK binaria a 1.200 bit/s e richiede al decoder di distinguere quattro frequenze.

## In questa guida

- [Che cos’è la modulazione FSK?](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/#section-1)
- [FSK binaria: un bit per simbolo](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/#section-2)
- [4-FSK: due bit per simbolo](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/#section-3)
- [Baud, bit al secondo, frequenza del tono e campioni](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/#section-4)
- [Profili TapeBytes e come scegliere il tuo](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/#section-5)

## Che cos’è la modulazione FSK?

In un modem audio, l’encoder divide i dati binari in simboli, poi riproduce il tono corrispondente durante la finestra temporale di ciascun simbolo. Un simbolo è una scelta all’interno di un insieme. Le frequenze devono restare distinguibili dopo il passaggio attraverso il registratore, il nastro e il percorso di riproduzione. Il decoder stima quale tono era presente nella finestra e applica la corrispondenza inversa.

Una sequenza di simboli uguali può suonare come un unico tono prolungato. Ogni simbolo occupa comunque la propria finestra, anche se la frequenza resta uguale. Per questo il ricevitore deve individuare sia la frequenza sia i confini temporali: una finestra spostata può includere parte del tono che precede o segue il simbolo.

Il WAV conserva i campioni della forma d’onda. La relazione fra toni e simboli dipende dal protocollo di TapeBytes. Un lettore audio può riprodurre il segnale leggendo l’intestazione del WAV. Il decoder deve anche riconoscere la struttura dei blocchi, la temporizzazione e l’associazione fra frequenze e simboli.

## FSK binaria: un bit per simbolo

Nei tre profili FSK TapeBytes associa 1.200 Hz al bit 0 e 2.400 Hz al bit 1. I profili usano gli stessi toni ma cambiano la durata dei simboli. In FSK 300, ogni bit dura 1/300 di secondo, circa 3,333 ms. In FSK 1.200 dura circa 0,833 ms. Il tono più alto resta a 2.400 Hz in entrambi i casi.

Per esempio, la sequenza 0 1 1 0 occupa quattro finestre consecutive a 1.200 Hz, 2.400 Hz, 2.400 Hz e 1.200 Hz. In FSK 300 le quattro finestre durano complessivamente circa 13,333 ms. In FSK 1.200 durano circa 3,333 ms. Puoi misurare la differenza mantenendo invariate sia le frequenze dei toni sia la frequenza di campionamento del WAV.

Finestre più lunghe danno al ricevitore più campioni da confrontare quando il segnale è rumoroso, attenuato o moderatamente distorto. Richiedono anche più tempo per registrare lo stesso file. Su una piastra che non conosci, conviene partire da un profilo lento con un piccolo archivio e provare una velocità maggiore dopo aver verificato il recupero.

## 4-FSK: due bit per simbolo

Quattro stati distinti possono rappresentare le coppie 00, 01, 10 e 11. Nel profilo 4-FSK 2.400, TapeBytes associa le coppie nell’ordine a 1.200 Hz, 2.400 Hz, 3.600 Hz e 4.800 Hz. In ciascuna finestra trasmette uno dei quattro toni.

Prendiamo il byte di valore esadecimale 1B. In binario è 00011011. L’encoder legge prima la coppia più significativa e ottiene 00, 01, 10 e 11. Le quattro finestre contengono così i quattro toni in ordine crescente. La FSK binaria richiede otto finestre per lo stesso byte. A 1.200 baud, le due codifiche durano rispettivamente circa 3,333 ms e 6,667 ms.

Il ricevitore deve distinguere più frequenze. Una piastra può attenuare i toni più alti, smussare le transizioni o modificare la frequenza e la durata apparenti quando la velocità del nastro varia. Per scegliere con precisione fra quattro toni servono un’acquisizione pulita e una buona temporizzazione. Un profilo verificato sul WAV generato va provato anche con una registrazione sulla tua piastra.

| Bit del simbolo | Tono in 4-FSK 2.400 |
| --- | --- |
| 00 | 1.200 Hz |
| 01 | 2.400 Hz |
| 10 | 3.600 Hz |
| 11 | 4.800 Hz |

![Forma d’onda del byte 0x1B. Quattro intervalli uguali rappresentano 00 a 1.200 Hz, 01 a 2.400 Hz, 10 a 3.600 Hz e 11 a 4.800 Hz.](https://tapebytes.lucasciacca.com/guide-figures/fsk-it.webp)

Segnale prodotto dal profilo 4-FSK a 2.400 bit/s. Ogni simbolo occupa 40 campioni a 48 kHz, circa 0,833 ms, e rappresenta due bit.

## Baud, bit al secondo, frequenza del tono e campioni

I baud misurano il numero di simboli al secondo. Moltiplica la velocità dei simboli per i bit associati a ciascuno: in 4-FSK 2.400, 1.200 baud × 2 bit per simbolo danno 2.400 bit/s. Il tono più alto del profilo è a 4.800 Hz, che misura quanti cicli della forma d’onda passano in un secondo. La frequenza di campionamento del PCM è un’altra grandezza.

TapeBytes salva il segnale PCM a 48.000 campioni al secondo per canale. Dividendo 48.000 per 1.200 baud ottieni 40 campioni per simbolo, in circa 0,833 ms. I quattro toni compiono rispettivamente uno, due, tre o quattro cicli in quei 40 campioni. Per osservare il byte di esempio, esamina quattro finestre consecutive da 40 campioni nei dati del blocco. Il preambolo e l’intestazione vengono prima e usano il profilo FSK binario più lento.

Per una verifica isolata in software, passa Uint8Array.of(0x1B) alla funzione encode del codec usando il profilo 4fsk2400. Individua l’inizio dei dati con blockLocations(1, 0, {profile: '4fsk2400'})[0].data. Suddividi i 160 campioni successivi in gruppi da 40 e confronta le frequenze dominanti con la tabella delle quattro coppie. La prova misura il segnale generato prima che il nastro introduca variazioni di velocità o livello.

Controlla la posizione della finestra di misura prima di interpretare la frequenza. Una misura sul tono iniziale a 1.200 Hz non descrive i dati, mentre una misura sopra l’intestazione rileva la FSK binaria anche quando il profilo dei dati è 4-FSK. In un’acquisizione, piccoli cambi di velocità possono muovere questi confini. Il decoder si aggancia alla struttura dei blocchi, confronta i toni candidati nella finestra del simbolo e può ripetere l’allineamento. Il blocco deve poi superare il CRC. Una traccia visivamente pulita è un indizio sulla qualità del segnale, non una conferma del recupero.

## Profili TapeBytes e come scegliere il tuo

La tabella riporta le grandezze del segnale durante la trasmissione dei dati su un canale. FSK 1.200 e 4-FSK 1.200 danno la stessa durata prevista per i byte utili: il profilo binario usa più simboli, mentre quello a quattro toni usa simboli più lunghi. Sul nastro possono comunque dare risultati diversi. A parità di velocità, provali entrambi per capire quale lascia più margine al ricevitore.

Il bitrate del profilo esclude intestazioni, pause, preamboli e copie. I dati stereo possono occupare entrambi i canali con blocchi diversi. In modalità Stereo + riferimento, il secondo canale porta il tono di sincronizzazione. Per confrontare due profili, usa lo stesso file, le stesse copie, la stessa modalità dei canali e la stessa catena audio. Misura la durata dei due WAV e verifica i file dopo aver registrato e riprodotto le cassette.

Per confrontare le acquisizioni, usa lo stesso tratto del WAV o del nastro e cerca i toni previsti per il profilo. Una componente a 4.800 Hz troppo debole si individua più facilmente in una sequenza nota che contiene il simbolo 11. In una finestra presa a caso non sai quale tono aspettarti. Una sequenza di prova definita rende il confronto ripetibile senza registrare documenti personali.

| Profilo | Dati per canale | Velocità dei simboli | Campioni per simbolo | Toni in Hz |
| --- | --- | --- | --- | --- |
| FSK 300 | 300 bit/s | 300 baud | 160 | 1.200 / 2.400 |
| FSK 600 | 600 bit/s | 600 baud | 80 | 1.200 / 2.400 |
| FSK 1.200 | 1.200 bit/s | 1.200 baud | 40 | 1.200 / 2.400 |
| 4-FSK 1.200 | 1.200 bit/s | 600 baud | 80 | 1.200 / 1.800 / 2.400 / 3.000 |
| 4-FSK 2.400 | 2.400 bit/s | 1.200 baud | 40 | 1.200 / 2.400 / 3.600 / 4.800 |

## Fonti

- [Profili di modulazione e generazione FSK di TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Microchip TB3350, modulazione e demodulazione FSK binaria](https://ww1.microchip.com/downloads/aemDocuments/documents/MCU08/ApplicationNotes/ApplicationNotes/TB3350-Freq-shitKeyModDemodulation-TCPeriph-AVR-EB-DS90003350.pdf)
- [GNU Radio, documentazione sul recupero del timing dei simboli](https://wiki.gnuradio.org/index.php/Symbol_Sync)

## Guide correlate

- [Come codificare file digitali in audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/)
- [Formato WAV e PCM: dai campioni digitali all’audio per cassetta](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/)
- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/)
- [Wow e flutter su musicassetta: come recuperare il clock dei dati](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/)
- [Quanti dati contiene una musicassetta C60 o C90?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
