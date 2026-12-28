<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/

Formato WAV e PCM: dai campioni digitali all’audio per cassetta — TapeBytes

Scopri come TapeBytes scrive il PCM in un WAV RIFF, cosa significano 48 kHz e 16 bit e come verificare le dimensioni con un file reale.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Formato WAV e PCM: dai campioni digitali all’audio per cassetta

WAV descrive come l’audio è organizzato in un file. Il PCM rappresenta il segnale con una sequenza di valori di ampiezza. TapeBytes genera toni a partire dai dati e ne scrive i campioni in un WAV PCM a 48 kHz e 16 bit.

## In questa guida

- [Un WAV descrive un flusso di campioni audio](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/#section-1)
- [Che cosa indicano 48 kHz e 16 bit](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/#section-2)
- [Come leggere i blocchi RIFF, fmt e data](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/#section-3)
- [Quanto occupa il PCM rispetto ai dati trasmessi](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/#section-4)
- [Quali impostazioni aiutano la decodifica](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/#section-5)

## Verifica l’esempio

[Scarica il testo originale](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Scarica il WAV di prova](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## Un WAV descrive un flusso di campioni audio

La stessa sequenza di campioni può essere salvata con o senza un’intestazione. Il PCM grezzo ha bisogno di informazioni esterne per stabilire frequenza di campionamento, numero di bit, ordine dei byte e numero di canali. Il contenitore WAVE può conservare queste informazioni insieme al segnale. Il programma di riproduzione le usa per leggere i campioni all’intervallo giusto e assegnarli al canale previsto.

WAVE può contenere varie codifiche audio. TapeBytes genera PCM lineare, che contiene direttamente i valori dei campioni. Quando un documento o un’immagine vengono preparati per la cassetta, i loro byte determinano quali toni sintetizzare. I valori PCM descrivono questi toni. Per risalire al documento il decoder deve conoscere sia il formato del segnale sia le regole della modulazione. La sola lettura del WAV produce i campioni.

## Che cosa indicano 48 kHz e 16 bit

La frequenza di campionamento indica quanti valori di ampiezza vengono registrati in un secondo per ciascun canale. TapeBytes ne genera 48.000, a intervalli di circa 20,83 microsecondi. Con questa frequenza un periodo del tono a 1.200 Hz occupa 40 campioni, mentre un periodo a 2.400 Hz ne occupa 20. Il numero di periodi contenuti in ciascun simbolo dipende dalla velocità impostata.

La profondità indica quanti bit rappresentano ogni valore di ampiezza. Nel PCM a 16 bit con segno i valori interi vanno da −32.768 a 32.767. Il programma che scrive il WAV ridimensiona i campioni interni, li arrotonda a interi e limita quelli fuori intervallo. La profondità determina il dettaglio con cui si rappresenta la forma d’onda. I bit di dati rappresentati da un tono dipendono invece dalla modulazione.

Un frame raccoglie i campioni presi nello stesso istante su tutti i canali. In mono un frame a 16 bit occupa due byte. In stereo il valore sinistro e quello destro formano un frame da quattro byte. Nei WAV stereo il flusso interlaccia i canali: prima sinistra e destra del primo istante, poi sinistra e destra del successivo.

![Grafico dei primi 24 campioni del primo simbolo dati nel WAV scaricabile. L’ampiezza sale da zero fino a un picco positivo e poi scende sotto zero.](https://tapebytes.lucasciacca.com/guide-figures/wav-pcm-it.webp)

Ogni punto è un campione reale del file di prova. A 48 kHz passano circa 20,83 µs tra due campioni. La linea aiuta a seguire la forma d’onda tra i valori memorizzati.

## Come leggere i blocchi RIFF, fmt e data

I primi quattro byte del file generato contengono la sigla RIFF. L’identificatore WAVE segue il campo della lunghezza RIFF. Il blocco fmt descrive la codifica PCM, il numero di canali, la frequenza di campionamento, i byte al secondo, la dimensione del frame e i bit per campione. Il blocco data contiene i campioni, con il byte meno significativo per primo in ciascun numero a 16 bit.

Nei WAV semplici generati da TapeBytes l’intestazione occupa 44 byte. Altri WAV validi possono avere blocchi aggiuntivi prima dell’audio. Per trovare l’inizio dei dati in un WAV generico, un lettore deve seguire le lunghezze dichiarate dei vari blocchi fino a data. Saltare 44 byte funziona per il file di esempio, ma può leggere i valori sbagliati in altri WAV.

Il WAV stereo a 48 kHz contiene i due canali nello stesso file. In modalità dati più riferimento, il secondo canale ospita un tono a 3 kHz. Lo spazio occupato dai campioni è identico a quello di un file di pari durata che usa entrambi i canali per i dati. Il WAV indica come riprodurre i canali, mentre la modalità scelta spiega a che cosa servono.

I campi del formato offrono anche un controllo di coerenza. In un file stereo a 16 bit, la dimensione del frame deve essere di quattro byte. A 48 kHz il valore previsto è di 192.000 byte al secondo. Il blocco data deve contenere frame completi per mantenere l’allineamento dei canali sinistro e destro. Nell’esempio la dimensione del blocco data e la frequenza dichiarata danno la stessa durata che si ottiene riproducendo il WAV.

## Quanto occupa il PCM rispetto ai dati trasmessi

Per il PCM non compresso a 48 kHz e 16 bit, moltiplica i frame al secondo per i byte di un frame. In mono occorrono 96.000 byte per un secondo di audio. In stereo ne occorrono 192.000. Per la dimensione del file aggiungi la sua intestazione e gli eventuali blocchi accessori. Le velocità del flusso PCM sono 768.000 bit/s in mono e 1.536.000 bit/s in stereo.

Confronta questi valori con la FSK mono a 1.200 bit/s. La parte di segnale occupata dai dati ha una velocità teorica di 150 byte di dati al secondo, prima di contare il tempo necessario a intestazioni, toni di riferimento e ripetizioni. Il bitrate del PCM e quello dei dati misurano due livelli distinti. Un secondo canale raddoppia i byte PCM al secondo ma aumenta i dati trasportati solo se viene usato come canale dati.

L’esempio mono scaricabile contiene 192.640 frame. A due byte per frame, il blocco data occupa 385.280 byte. Con i 44 byte di intestazione il WAV misura 385.324 byte. Dividendo 192.640 per 48.000 si ottengono circa 4,013 secondi. Il testo da 15 byte si recupera interpretando i toni, anche se il WAV usa centinaia di migliaia di byte per descrivere quel segnale.

| PCM a 48 kHz e 16 bit | Byte per frame | Byte audio al secondo |
| --- | --- | --- |
| Mono | 2 | 96.000 |
| Stereo | 4 | 192.000 |

## Quali impostazioni aiutano la decodifica

Per esportare una cattura da cassetta usa PCM non compresso e conserva entrambi i canali se sono presenti nella registrazione. Convertire lo stereo in mono somma le due forme d’onda e fa perdere l’identità dei canali. Compressione audio con perdita, riduzione aggressiva del rumore e saturazione possono alterare i toni o i marcatori di sincronismo che il decoder cerca.

L’ingresso della scheda audio può funzionare a una frequenza diversa da 48 kHz. TapeBytes ricampiona l’audio importato alla frequenza che usa il decoder. Se esporti il file con un altro programma, conserva nel WAV l’indicazione esatta della frequenza utilizzata. Dichiarare 48.000 campioni al secondo quando i valori sono stati presi a 44.100 accelera la riproduzione e sposta le frequenze dei toni. Un vero ricampionamento cambia il numero di campioni senza modificare la durata.

Se un file non viene decodificato, conserva la cattura originale per riprovare con altre impostazioni o confrontarla con il WAV generato. Controlla prima se i canali sono presenti e separati, se il livello ha saturato e se l’acquisizione copre tutta la trasmissione.

In Decodifica scegli la modalità dei canali in base alla registrazione. Quando il destro porta il riferimento continuo, un WAV stereo permette di usarlo per la correzione del timing. Quando entrambi i canali contengono dati, conservarli separati permette al decoder di cercare blocchi e copie su ciascuno. Con un WAV mono scegli invece la modalità Mono.

## Fonti

- [Riferimento Microsoft per RIFF, WAVE, fmt e data](https://learn.microsoft.com/en-us/windows/win32/xaudio2/resource-interchange-file-format--riff-)
- [Riferimento Microsoft WAVEFORMATEX sui campi di campionamento](https://learn.microsoft.com/en-us/windows/win32/wmdm/-waveformatex)
- [Descrizione del formato WAVE con PCM lineare della Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000002.shtml)
- [Scrittura dei WAV stereo e mono in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)

## Guide correlate

- [Come codificare file digitali in audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/)
- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/)
- [Come funzionano FSK e 4-FSK nell’audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/)
- [Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
