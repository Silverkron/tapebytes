<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/

Quanti dati contiene una musicassetta C60 o C90? — TapeBytes

Stima quanti dati entrano su un lato o su tutta una C60 o C90 e come cambia il risultato con due canali o più copie.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Quanti dati contiene una musicassetta C60 o C90?

Una C90 può contenere circa 1,19 MB di archivio per lato, usando la modalità a 2.400 bit/s, due canali dati e una sola copia. Vediamo da dove viene la stima e perché cambia quando scegli un’altra impostazione.

## In questa guida

- [Quanto tempo posso usare su un lato?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/#section-1)
- [Quanto contano la velocità, i canali e le copie?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/#section-2)
- [Quali capacità stima TapeBytes per una C60 e una C90?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/#section-3)
- [Perché entrano meno byte del conto teorico?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/#section-4)
- [Come scelgo le impostazioni per la mia cassetta?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/#section-5)

## Quanto tempo posso usare su un lato?

C60 e C90 indicano la durata nominale dell’intera cassetta. Una C60 offre 30 minuti per lato e una C90 ne offre 45. In Codifica imposta la durata del singolo lato. Se c’è già una registrazione, usa il tempo che rimane e lascia un margine per l’inizio e la fine del nastro.

Per i profili standard prepara un WAV per lato. I byte della cassetta, riportati qui come dimensione dell’archivio, misurano il pacchetto da trasmettere. Il WAV occupa spazio sul computer perché descrive l’audio per tutta la durata del lato.

## Quanto contano la velocità, i canali e le copie?

Una C60 ha 1.800 secondi per lato. A 2.400 bit/s, un solo canale può trasportare al massimo 1.800 × 2.400 ÷ 8 = 540.000 byte prima di contare le pause e i controlli. Si divide per otto perché un byte è composto da otto bit.

Con dati su sinistra e destra, i due canali possono lavorare nello stesso momento. Con un tono di riferimento a destra, soltanto il sinistro trasporta i file. Una seconda copia usa parte del tempo per registrare di nuovo gli stessi dati.

## Quali capacità stima TapeBytes per una C60 e una C90?

La tabella usa 4-FSK a 2.400 bit/s per canale. In questo profilo, quattro toni rappresentano i dati e la velocità indicata vale mentre il segnale li sta trasmettendo. La tabella usa la durata nominale del lato, senza voce iniziale.

I valori in byte includono lo spazio del pacchetto che contiene i file, compresi nomi e altre informazioni. La colonna totale somma due lati con le stesse impostazioni. Nel grafico, un MB equivale a un milione di byte.

| Cassetta | Canali dati | Copie | Byte di archivio per lato | Byte di archivio sui due lati |
| --- | --- | --- | --- | --- |
| C60 | 1 | 1 | 397.079 | 794.158 |
| C60 | 1 | 2 | 198.539 | 397.078 |
| C60 | 2 | 1 | 793.367 | 1.586.734 |
| C60 | 2 | 2 | 396.288 | 792.576 |
| C90 | 1 | 1 | 595.881 | 1.191.762 |
| C90 | 1 | 2 | 297.940 | 595.880 |
| C90 | 2 | 1 | 1.190.825 | 2.381.650 |
| C90 | 2 | 2 | 594.944 | 1.189.888 |

![Grafico a barre del budget archivio per lato in 4-FSK stereo: C60 0,793 MB con una copia e 0,396 MB con due. C90 1,191 MB con una copia e 0,595 MB con due.](https://tapebytes.lucasciacca.com/guide-figures/capacity-it.webp)

Confronta le barre della stessa cassetta per vedere quanto spazio impegna una seconda copia. Sono stime dell’archivio completo, inclusi i dati usati per descrivere i file.

## Perché entrano meno byte del conto teorico?

TapeBytes divide il pacchetto in pezzi numerati di massimo 1.024 byte. Prima di ogni pezzo trasmette una breve pausa, una sequenza riconoscibile e le informazioni per leggerlo. In totale passano circa 1,22 secondi prima dei dati, anche quando il pezzo finale è piccolo.

Anche nomi, dimensioni e valori di controllo dei file richiedono spazio. L’introduzione vocale, se attiva, usa altro tempo. Due selezioni con la stessa dimensione possono quindi produrre WAV di durata diversa.

![Barra in scala di un blocco pieno. Prima dei dati passano 1,223 secondi, poi i 1.024 byte occupano 3,413 secondi.](https://tapebytes.lucasciacca.com/guide-figures/block-anatomy-it.webp)

Il tratto viola viene prima dei dati. È necessario anche se il blocco contiene meno byte. Qui la parte azzurra mostra un blocco pieno a 2.400 bit/s.

## Come scelgo le impostazioni per la mia cassetta?

Carica i file reali in Codifica e confronta la durata con il tempo rimasto. Prova prima una piccola registrazione con le stesse impostazioni, poi verifica che la tua piastra restituisca i file interi.

Il prototipo C60 è un altro formato e ha un suo calcolo. A 6.000 bit/s per canale stima circa 4,28 MB impacchettati sui due lati di una C60. La guida alla modalità sperimentale spiega come confrontare quella stima con una prova su nastro.

## Fonti

- [Codec FSK di TapeBytes e calcolo della durata](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Pianificazione di capacità e volumi DQPSK](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [Documentazione TapeBytes su modalità audio e capacità](https://github.com/Silverkron/tapebytes/blob/main/docs/audio-modes.md)

## Guide correlate

- [Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/)
- [Come funzionano FSK e 4-FSK nell’audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/)
- [Come funziona il prototipo DQPSK stereo di TapeBytes per C60](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
