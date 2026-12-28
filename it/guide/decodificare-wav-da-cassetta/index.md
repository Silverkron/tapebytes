<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/

Come si decodifica un WAV da musicassetta per tornare ai file — TapeBytes

Prova a recuperare un file da un WAV. Scopri che cosa cerca TapeBytes nell’audio e cosa significa quando manca un blocco.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Come si decodifica un WAV da musicassetta per tornare ai file

Hai un WAV che all’ascolto sembra una serie di bip. Vediamo come TapeBytes torna dal suono al file originale e come capire che cosa manca se la lettura si ferma prima della fine.

## In questa guida

- [Quale WAV devo aprire?](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/#section-1)
- [Come trova l’inizio dei dati?](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/#section-2)
- [Come torna dai toni ai byte?](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/#section-3)
- [Che cosa significa 115 blocchi su 116?](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/#section-4)
- [Quando compare il file da scaricare?](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/#section-5)
- [Che cosa controllo se il recupero si ferma?](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/#section-6)

## Verifica l’esempio

[Scarica il testo originale](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Scarica il WAV di prova](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## Quale WAV devo aprire?

Per la prima prova, scarica il WAV in alto. In Decodifica scegli Mono e aprilo nella scheda Da file. È lo stesso esempio della guida alla codifica. Il risultato atteso è un file chiamato tapebytes-demo.txt, di 15 byte.

Per provare la cassetta, usa invece il WAV acquisito mentre la piastra riproduce il nastro. Se la registrazione è stereo, conserva i canali sinistro e destro separati. Il destro può contenere dati o un tono di riferimento, cioè un suono regolare che aiuta TapeBytes a seguire la velocità.

## Come trova l’inizio dei dati?

TapeBytes cerca il breve schema di toni che precede ogni blocco, cioè ogni pezzo numerato del pacchetto da recuperare. Quello schema si chiama preambolo. Subito dopo legge l’intestazione, che indica quale blocco arriva e come interpretare i toni che seguono.

L’intestazione contiene anche un valore di controllo, il CRC. TapeBytes lo ricalcola da ciò che ha letto. Un valore diverso indica che la lettura va scartata. Se la prima ricerca salta un’intestazione, le posizioni dei blocchi già confermati aiutano a restringere una nuova ricerca.

## Come torna dai toni ai byte?

Nel WAV di prova un tono grave rappresenta uno 0 e uno più acuto rappresenta un 1. TapeBytes ascolta brevi intervalli e decide quale tono è presente in ognuno. Ogni gruppo di otto bit recuperati forma un byte.

Sul nastro gli intervalli possono durare un po’ di più o di meno. TapeBytes può seguire un tono di riferimento registrato a parte, oppure provare a riallineare la lettura usando i toni dei dati. Il nuovo tentativo è valido se i byte ottenuti superano il controllo del blocco.

## Che cosa significa 115 blocchi su 116?

Il conteggio indica quanti pezzi diversi dell’archivio sono stati recuperati. Anche se hai registrato due copie, il blocco numero 7 occupa sempre una sola posizione. Se la prima copia è danneggiata, TapeBytes può usare quella successiva se supera il controllo.

Con 115 su 116 manca ancora un pezzo. Una seconda lettura di un blocco già valido lascia il conteggio a 115. La copia utile è quella del blocco che manca.

![Nella prima copia sono leggibili A e C. Nella seconda sono leggibili A e B. Il risultato contiene A, B e C una volta ciascuno.](https://tapebytes.lucasciacca.com/guide-figures/missing-block-it.webp)

Conta le colonne, cioè le posizioni distinte. La seconda copia porta B e completa il gruppo. Trova anche A, che era già valido.

## Quando compare il file da scaricare?

Quando ha tutti i blocchi, TapeBytes li mette in ordine e verifica l’archivio. L’archivio è il pacchetto che contiene i file originali e le informazioni per separarli, come nomi e dimensioni.

Per ogni file, TapeBytes calcola un’impronta del contenuto con il metodo SHA-256 e la confronta con quella salvata durante la codifica. Se corrispondono, puoi scaricare il file. Nell’esempio il testo contiene «TapeBytes demo» seguito da un a capo.

![Diagramma che segue la lettura dell’audio, il riconoscimento dei blocchi, la scelta di una copia valida e il controllo del file.](https://tapebytes.lucasciacca.com/guide-figures/decode-audio-it.webp)

Segui il percorso dalla cattura al file. Il CRC serve a verificare un blocco. L’impronta SHA-256 si controlla dopo aver ricostruito il file.

## Che cosa controllo se il recupero si ferma?

Prova prima il WAV generato da TapeBytes. Se lo leggi correttamente, prova la cattura dalla piastra. Controlla di aver registrato fino alla fine, di aver mantenuto separati i canali previsti e che il livello non abbia appiattito i picchi del segnale.

Conserva i due WAV per confrontarli. Se una nuova acquisizione perde ancora gli stessi blocchi, prova una breve nuova registrazione a velocità dati più bassa o con una copia aggiuntiva. Confronta il numero di blocchi recuperati e verifica il file ottenuto.

## Fonti

- [Scansione dei blocchi e assemblaggio dell’archivio in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Recupero del timing FSK in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/fsk-timing.js)
- [Correzione tramite riferimento e decodifica delle registrazioni](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)
- [Riferimento GNU Radio per la sincronizzazione dei simboli](https://wiki.gnuradio.org/index.php/Symbol_Sync)

## Guide correlate

- [Come TapeBytes trasforma un file in audio per cassetta](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/)
- [Formato WAV e PCM: dai campioni digitali all’audio per cassetta](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/)
- [Perché la velocità del nastro conta per il recupero dei dati](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/)
- [Come TapeBytes recupera e verifica i dati su musicassetta](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/)

[Apri il decoder per musicassetta](https://tapebytes.lucasciacca.com/it/decode/)
