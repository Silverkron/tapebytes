<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/

Come TapeBytes recupera e verifica i dati su musicassetta — TapeBytes

Scopri a cosa servono le copie, come TapeBytes verifica il file recuperato e quando Reed–Solomon può riparare pezzi mancanti.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Come TapeBytes recupera e verifica i dati su musicassetta

Hai registrato due copie, ma TapeBytes ne legge solo 115 su 116. Quel numero conta i pezzi distinti. Vediamo come l’app riconosce quelli leggibili, quando usa una seconda copia e come verifica il file.

## In questa guida

- [Che cosa conta TapeBytes durante il recupero?](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/#section-1)
- [Come decide se una copia è leggibile?](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/#section-2)
- [Che cosa controlla sull’intero file?](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/#section-3)
- [Quando aiuta registrare due copie?](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/#section-4)
- [Come può il prototipo ricostruire un blocco mancante?](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/#section-5)
- [Come misuro il risultato sulla mia piastra?](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/#section-6)

## Che cosa conta TapeBytes durante il recupero?

TapeBytes divide il pacchetto da registrare in pezzi numerati chiamati blocchi. Il contatore avanza quando il programma trova per la prima volta un blocco valido per una posizione. Due copie dello stesso pezzo riempiono la stessa posizione.

Con 115 su 116 manca ancora un blocco. Per completare la lettura serve una copia valida proprio del pezzo mancante o, quando il formato lo prevede, abbastanza dati per ricostruirlo.

![Nella prima copia sono leggibili A e C. Nella seconda sono leggibili A e B. Il risultato contiene A, B e C una volta ciascuno.](https://tapebytes.lucasciacca.com/guide-figures/missing-block-it.webp)

Conta le colonne, cioè le posizioni distinte. La seconda copia porta B e completa il gruppo. Trova anche A, che era già valido.

## Come decide se una copia è leggibile?

Durante la codifica, TapeBytes calcola un breve valore di controllo dai dati di ciascun blocco. Il metodo usato si chiama CRC32. Quando rilegge il blocco, TapeBytes rifà il calcolo e lo confronta con il valore registrato.

Se i valori non coincidono, TapeBytes scarta il blocco e continua a cercare. Il controllo segnala il problema. Nella FSK standard, la possibilità di recuperare quel blocco viene dalla prossima copia leggibile.

## Che cosa controlla sull’intero file?

Quando ha tutti i blocchi, TapeBytes rimette in ordine i pezzi e controlla il pacchetto completo. Poi calcola per ciascun file un’impronta del suo contenuto usando il metodo SHA-256 e la confronta con quella salvata durante la codifica.

Il file diventa scaricabile quando supera i controlli. Con il tuo originale a disposizione, puoi anche confrontare direttamente i due file byte per byte.

## Quando aiuta registrare due copie?

Nella FSK standard, TapeBytes registra di nuovo gli stessi blocchi. Immagina che un breve difetto copra il blocco A nella prima copia. Se il blocco A passa il controllo più avanti sul nastro, l’app può riempire quel posto.

In Dati stereo, le due copie di un blocco viaggiano su canali diversi e in momenti diversi. Una seconda copia usa più tempo sul nastro, ma dà una nuova occasione di leggere il blocco.

## Come può il prototipo ricostruire un blocco mancante?

Il prototipo C60 usa la modulazione DQPSK e aggiunge blocchi di riparazione. Questi contengono valori calcolati a partire da un gruppo di blocchi dati. Il metodo che li produce e li usa per il recupero si chiama Reed–Solomon. Nei grafici, questi valori di riparazione sono indicati come parità.

Un gruppo pieno ha 64 blocchi dati e 8 di riparazione. Nel grafico arrivano solo 60 blocchi dati. Gli otto di riparazione sono disponibili e permettono di ricostruire i quattro mancanti. Il limite vale per ciascun gruppo.

| Blocchi dati mancanti | Blocchi di riparazione validi | Risultato nel gruppo |
| --- | --- | --- |
| 0 | da 0 a 8 | I blocchi originali sono già sufficienti |
| 5 | almeno 5 | I cinque blocchi si possono ricostruire |
| 5 | 4 | Manca un blocco di riparazione valido |
| 9 | 8 | La perdita supera il budget del gruppo |

![Confronto tra ripetizione FSK e riparazione DQPSK. FSK sceglie la copia integra del blocco. Nell’esempio Reed–Solomon la parità ricostruisce quattro pacchetti dati mancanti.](https://tapebytes.lucasciacca.com/guide-figures/redundancy-it.webp)

Nella riga superiore TapeBytes usa la seconda copia del blocco A. Nella riga inferiore ricostruisce quattro blocchi dati mancanti usando i blocchi di riparazione disponibili.

## Come misuro il risultato sulla mia piastra?

Registra lo stesso piccolo file prima con una copia, poi con due. Mantieni uguali il profilo e i collegamenti. Annota quanto nastro usa ciascuna prova, quanti blocchi distinti recuperi e se il file finale supera la verifica.

Per il prototipo prova un WAV separato. Quel formato trasmette blocchi di riparazione e ha un comportamento diverso in caso di danno. Confronta i file recuperati e le durate registrate.

## Fonti

- [NIST, standard SHA-256 in FIPS 180-4](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)
- [IETF, schemi di correzione Reed–Solomon](https://datatracker.ietf.org/doc/html/rfc5510)
- [TapeBytes, controlli FSK e copie dei blocchi](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [TapeBytes, riparazione di cancellazioni e verifica dei lati](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)

## Guide correlate

- [Che cos’è Reed–Solomon e come recupera i dati mancanti](https://tapebytes.lucasciacca.com/it/guide/codice-reed-solomon/)
- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/)
- [Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/)
- [Perché la velocità del nastro conta per il recupero dei dati](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/)
- [Come funziona il prototipo DQPSK stereo di TapeBytes per C60](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
