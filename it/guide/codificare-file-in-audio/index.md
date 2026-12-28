<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/

Come TapeBytes trasforma un file in audio per cassetta — TapeBytes

Segui un file di testo mentre TapeBytes lo trasforma in un WAV da registrare su cassetta. Scopri cosa trasportano i toni e prova a recuperare il file.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Come TapeBytes trasforma un file in audio per cassetta

Parti da un file di testo e ottieni un WAV che all’ascolto sembra una serie di bip. Se registri quel suono su cassetta, il nastro può conservare le informazioni che servono per recuperare il file. Seguiamo lo stesso esempio dall’inizio alla fine, così puoi provarlo anche senza una piastra.

## In questa guida

- [Che cosa succede al file originale?](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/#section-1)
- [Perché dividere l’archivio in blocchi numerati?](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/#section-2)
- [Come si trasformano uno 0 e un 1 in suoni?](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/#section-3)
- [Che cosa cambia con più di una copia?](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/#section-4)
- [Perché 15 byte producono circa quattro secondi di WAV?](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/#section-5)
- [Come verifico che il file venga recuperato?](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/#section-6)

## Verifica l’esempio

[Scarica il testo originale](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Scarica il WAV di prova](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## Che cosa succede al file originale?

Il file di prova, tapebytes-demo.txt, contiene la scritta «TapeBytes demo» seguita da un a capo. In tutto sono 15 byte. Un byte è un’unità di dati composta da otto bit, ciascuno dei quali vale 0 oppure 1. In questo esempio ogni carattere, compresi lo spazio e l’a capo, occupa un byte.

Per restituirti lo stesso file, TapeBytes deve conservare sia il contenuto sia il nome. Raccoglie i byte del file e informazioni come il nome e la dimensione in un unico pacchetto, chiamato archivio. Nell’esempio l’archivio occupa 156 byte, di cui 15 sono quelli del testo originale.

## Perché dividere l’archivio in blocchi numerati?

Se un tratto rovinato del nastro rende illeggibile una parte dell’audio, è utile sapere esattamente quale pezzo manca. TapeBytes trasmette l’archivio in pezzi numerati, chiamati blocchi. Ogni blocco può contenere fino a 1.024 byte dell’archivio, quindi in questo esempio ne basta uno.

Una breve sequenza riconoscibile segna l’inizio di ogni blocco. Segue l’intestazione, che indica quale blocco sta arrivando e come leggerlo. TapeBytes aggiunge anche un valore di controllo chiamato CRC32. Quando rilegge il blocco, ricalcola quel valore dai dati recuperati e scarta il blocco se i due valori differiscono.

![Barra in scala di un blocco pieno. Prima dei dati passano 1,223 secondi, poi i 1.024 byte occupano 3,413 secondi.](https://tapebytes.lucasciacca.com/guide-figures/block-anatomy-it.webp)

Il tratto viola viene prima dei dati. È necessario anche se il blocco contiene meno byte. Qui la parte azzurra mostra un blocco pieno a 2.400 bit/s.

## Come si trasformano uno 0 e un 1 in suoni?

TapeBytes usa un tono più grave per lo 0 e uno più acuto per l’1. Nell’esempio le frequenze dei due toni sono 1.200 e 2.400 hertz (Hz). La sequenza 0, 1, 0 diventa quindi un tono grave, uno acuto e uno grave, in quest’ordine. Durante la riproduzione, TapeBytes analizza il suono a brevi intervalli consecutivi per risalire ai bit.

Questo modo di trasmettere dati cambiando la frequenza del tono si chiama modulazione a spostamento di frequenza (FSK). Nell’esempio TapeBytes invia 1.200 bit al secondo durante la parte che contiene i dati. I valori in hertz indicano quanto sono acuti i toni. I bit al secondo indicano la velocità con cui viaggiano i dati.

![Tre intervalli della stessa durata per i bit 0, 1, 0. I due intervalli esterni hanno una oscillazione, quello centrale ne ha due.](https://tapebytes.lucasciacca.com/guide-figures/binary-tones-it.webp)

Leggi da sinistra a destra. Il tratto centrale contiene due oscillazioni nello stesso tempo in cui il tono grave ne compie una.

## Che cosa cambia con più di una copia?

Il WAV di prova usa un solo canale audio (Mono) e invia ogni blocco una sola volta. Se chiedi a TapeBytes due copie e un difetto del nastro ne danneggia una, l’app può usare l’altra copia dello stesso blocco, se supera il controllo. Registrare la seconda copia richiede più tempo.

L’audio stereo viaggia su due canali distinti, sinistro e destro. Nella modalità Dati stereo, TapeBytes può inviare blocchi diversi sui due canali nello stesso momento. Per usarla, i collegamenti e la piastra devono mantenere separati i due canali.

## Perché 15 byte producono circa quattro secondi di WAV?

Un file WAV contiene le informazioni che un lettore usa per riprodurre un suono. TapeBytes genera i toni e salva il livello del segnale a intervalli regolari. Ciascuno di questi valori è un campione audio. In questo WAV ci sono 48.000 campioni al secondo (48 kHz) e ogni valore occupa 16 bit. Questo modo di rappresentare il suono con numeri si chiama modulazione a codifica di impulsi (PCM).

Il WAV contiene i campioni dell’intero segnale, dal tono iniziale che aiuta a trovare il ritmo della trasmissione fino all’intestazione e ai toni dei dati. Ecco perché il file di 15 byte produce circa quattro secondi di audio. Per registrarlo, riproduci il WAV verso l’ingresso di linea della piastra e lascialo andare fino alla fine.

![Sei passaggi con frecce dal testo di 15 byte all’archivio di 156 byte, poi a un blocco, due toni, campioni audio e un WAV mono di circa quattro secondi.](https://tapebytes.lucasciacca.com/guide-figures/encode-audio-it.webp)

Segui le frecce dal testo originale al WAV. I 15 e i 156 byte indicano le dimensioni del file e dell’archivio. L’ultimo riquadro mostra la durata dell’audio ottenuto.

## Come verifico che il file venga recuperato?

Seleziona «Scarica il WAV di prova» in alto in questa pagina. In Decodifica, scegli la modalità Mono, apri la scheda Da file e seleziona il WAV. TapeBytes legge i toni, ricostruisce l’archivio e verifica il file recuperato prima di fartelo scaricare.

Controlla che il risultato si chiami tapebytes-demo.txt e contenga «TapeBytes demo» seguito da un a capo. Il file di testo scaricabile in alto è l’originale. Questa prova verifica l’audio generato. Per verificare anche la piastra, registra il WAV, acquisisci l’audio riprodotto dal nastro e ripeti il controllo su quella registrazione.

## Fonti

- [Encoder, struttura dell’archivio e profili di modulazione di TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Generazione dei WAV stereo e del riferimento in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)
- [Nota tecnica Microchip su modulazione e demodulazione FSK](https://ww1.microchip.com/downloads/aemDocuments/documents/MCU08/ApplicationNotes/ApplicationNotes/TB3350-Freq-shitKeyModDemodulation-TCPeriph-AVR-EB-DS90003350.pdf)

## Guide correlate

- [Formato WAV e PCM: dai campioni digitali all’audio per cassetta](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/)
- [Come funzionano FSK e 4-FSK nell’audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/)
- [Quanti dati contiene una musicassetta C60 o C90?](https://tapebytes.lucasciacca.com/it/guide/capacita-musicassetta-c60-c90/)
- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
