<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/

Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta — TapeBytes

Scopri che cosa viaggia sui canali destro e sinistro in Mono, Stereo con riferimento e Dati stereo. Riconosci le pause previste.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta

Un canale silenzioso può essere previsto dal WAV oppure dipendere da un collegamento. Vediamo che cosa TapeBytes invia a sinistra e a destra e come distinguere i due casi.

## In questa guida

- [Che cosa passa a sinistra e a destra?](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/#section-1)
- [Come verifico che entrambi i canali arrivino alla piastra?](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/#section-2)
- [Come si distribuiscono due copie?](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/#section-3)
- [Quando TapeBytes riempie meglio entrambi i canali?](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/#section-4)
- [Come capisco se il silenzio è un problema?](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/#section-5)

## Che cosa passa a sinistra e a destra?

In Mono, TapeBytes usa un solo canale audio per i dati. In Stereo con Tono di riferimento, i file viaggiano a sinistra e il destro porta un tono regolare a 3.000 Hz che aiuta a seguire la velocità del nastro.

In Dati stereo, entrambi i canali portano i file. TapeBytes divide i dati in pezzi numerati, chiamati blocchi, e può inviare due blocchi diversi nello stesso momento.

| Modalità | Canale sinistro | Canale destro | Quando usarla |
| --- | --- | --- | --- |
| Stereo con riferimento | Dati | Tono continuo a 3.000 Hz | Seguire la velocità del nastro |
| Dati stereo | Blocchi dati | Altri blocchi dello stesso archivio | Usare entrambe le tracce per i dati |
| Mono | Un solo flusso dati | Nessun secondo flusso registrato | Usare un canale audio isolato |

## Come verifico che entrambi i canali arrivino alla piastra?

Usa l’ingresso e l’uscita di linea della piastra. Per la cattura, serve un ingresso stereo o due ingressi dell’interfaccia audio assegnati separatamente a sinistra e destra. Un solo connettore può comunque nascondere una somma in mono.

Usa i due indicatori o apri il WAV acquisito e confronta le tracce. Il pulsante di ascolto in Decodifica riproduce il sinistro. Per provare solo il destro, salvalo prima come WAV mono. In modalità Mono, da un WAV stereo TapeBytes legge il sinistro.

![Per registrare, LINE OUT del computer va a LINE IN della piastra. Per acquisire, LINE OUT della piastra va a LINE IN del computer. Sinistra e destra restano separate.](https://tapebytes.lucasciacca.com/guide-figures/stereo-connections-it.webp)

Segui le frecce della riga che ti serve. Il verso del segnale cambia tra registrazione e acquisizione. Il sinistro rimane sinistro e il destro rimane destro.

## Come si distribuiscono due copie?

Con una sola copia, immagina tre blocchi A, B e C. TapeBytes può scrivere A e B insieme, uno a sinistra e uno a destra. Il blocco C resta da registrare da solo, quindi per quel tratto una delle tracce può rimanere vuota.

Con due copie in Dati stereo, ciascun blocco torna sul canale opposto e in un momento diverso. TapeBytes può raccogliere i blocchi leggibili da entrambe le tracce. Se il destro è riservato al tono di riferimento, le copie dei dati restano tutte a sinistra.

## Quando TapeBytes riempie meglio entrambi i canali?

Se restano tre blocchi di durata simile con due copie, TapeBytes può accoppiarli in tre intervalli. Le sigle nel grafico indicano le due disposizioni: TVBLK004 è quella precedente, TVBLK005 è quella incrociata. A₁ e A₂ sono le due copie dello stesso blocco.

Nel caso mostrato, la disposizione incrociata fa passare la durata da 30,70 a 25,90 secondi. Anche così, se uno dei due blocchi in coppia finisce prima dell’altro, quel canale resta in silenzio fino alla coppia successiva.

| Intervallo | Sinistra | Destra |
| --- | --- | --- |
| 1 | A₁ | B₁ |
| 2 | B₂ | C₁ |
| 3 | C₂ | A₂ |

![Due disposizioni stereo degli stessi tre blocchi. TVBLK004 lascia un canale inattivo negli ultimi intervalli e dura 30,70 secondi. TVBLK005 incrocia le copie in tre intervalli accoppiati e dura 25,90 secondi.](https://tapebytes.lucasciacca.com/guide-figures/stereo-it.webp)

Segui lo stesso colore nelle due tracce per trovare le due copie di ogni blocco. Confronta la durata in alto a destra dei due schemi.

## Come capisco se il silenzio è un problema?

Confronta il WAV originale con la registrazione. Se la pausa appare anche nell’originale, può dipendere dalla disposizione dei blocchi. Se un canale sparisce solo nella cattura, prova i collegamenti e accertati che l’interfaccia fornisca due ingressi separati.

Prima di registrare un lato intero, usa un file piccolo e prova il recupero sulla piastra con la modalità che intendi usare.

## Fonti

- [Manuale di Audacity, registrazione con piastre per cassette USB](https://manual.audacityteam.org/man/recording_with_usb_turntables.html)
- [TapeBytes, codice del layout e della disposizione a blocchi](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [TapeBytes, modalità stereo dati e riferimento](https://github.com/Silverkron/tapebytes/blob/main/docs/audio-modes.md)

## Guide correlate

- [Perché la velocità del nastro conta per il recupero dei dati](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/)
- [Quanti dati contiene una musicassetta C60 o C90?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/)
- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/)
- [Come TapeBytes recupera e verifica i dati su musicassetta](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
