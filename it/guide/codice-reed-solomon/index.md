<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/codice-reed-solomon/

Che cos’è Reed–Solomon e come recupera i dati mancanti — TapeBytes

Una spiegazione di Reed–Solomon con esempi di pacchetti, QR code e cassette, diagrammi di recupero e librerie per sette ambienti.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Che cos’è Reed–Solomon e come recupera i dati mancanti

Il 24 gennaio 1986 Voyager 2 sorvolò Urano. Quando il segnale radio raggiunse le antenne a Terra, erano passate circa due ore e quarantacinque minuti dal momento in cui la sonda lo aveva trasmesso. Quel segnale era debole e trasportava, un numero alla volta, le immagini del pianeta. Se una parte fosse arrivata alterata, chiedere alla sonda di rimandarla e ricevere la risposta avrebbe richiesto altre cinque ore e mezza di sola propagazione radio. I tecnici della missione avevano previsto un modo per riparare i dati direttamente a Terra. Si chiamava Reed–Solomon.

## In questa guida

- [Come si recupera un messaggio senza farselo rimandare?](https://tapebytes.lucasciacca.com/it/guide/codice-reed-solomon/#section-1)
- [Come si ricostruiscono i valori senza avere le copie?](https://tapebytes.lucasciacca.com/it/guide/codice-reed-solomon/#section-2)
- [Che differenza c’è tra un valore mancante e uno sbagliato?](https://tapebytes.lucasciacca.com/it/guide/codice-reed-solomon/#section-3)
- [Che cosa fanno il controllo e il codice di riparazione?](https://tapebytes.lucasciacca.com/it/guide/codice-reed-solomon/#section-4)
- [Dove si usa e quanto costa la protezione?](https://tapebytes.lucasciacca.com/it/guide/codice-reed-solomon/#section-5)
- [Come si traduce questo in una cassetta TapeBytes?](https://tapebytes.lucasciacca.com/it/guide/codice-reed-solomon/#section-6)
- [Quale libreria scegliere per il proprio progetto?](https://tapebytes.lucasciacca.com/it/guide/codice-reed-solomon/#section-7)

## Come si recupera un messaggio senza farselo rimandare?

Il problema risaliva a prima di Voyager. Negli anni Cinquanta, al Lincoln Laboratory, Irving Reed e Gustave Solomon studiavano come far arrivare integri i dati radar su collegamenti disturbati. All’epoca si poteva inviare lo stesso messaggio più volte e accettare, per ogni posizione, il valore comparso più spesso. Ogni ripetizione occupava il collegamento e la maggioranza poteva comunque sbagliare. Nel 1960 i due ricercatori pubblicarono un’altra idea: ricavare dai dati originali informazioni aggiuntive, da spedire con il messaggio per poterlo riparare all’arrivo.

Per vedere come funziona, immagina di inviare la luminosità di due punti di un’immagine. Il primo vale 1, il secondo 3. Prima di spedire aggiungi un terzo numero, la loro somma: 4. A destinazione arrivano il primo valore e la somma. Il secondo manca, ma chi riceve fa 4 − 1 e ritrova 3 con quello che ha già in mano.

Adesso togli entrambi i valori originali. Rimane il 4, che può venire da 1 + 3 oppure da 2 + 2. Per scegliere la risposta corretta serve un secondo indizio, che dica qualcosa di diverso sugli stessi dati. Questi indizi calcolati prima dell’invio si chiamano valori di parità. Nel prossimo esempio, due valori di parità permettono di ritrovare entrambi gli originali.

![La prima ricezione richiede 2 ore e 45 minuti. In caso di rinvio ipotetico, la richiesta alla sonda e la risposta richiedono altre 5 ore e 30 minuti.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-resend-it.webp)

Confronta il primo tragitto con i due aggiuntivi. Se il ricevitore ha già abbastanza informazioni di riparazione, può risolvere la perdita a Terra e risparmiarsi l’attesa del nuovo invio.

## Come si ricostruiscono i valori senza avere le copie?

Su un grafico, metti l’indice del pezzo sull’asse orizzontale e il suo valore su quello verticale. I dati originali diventano i punti (0, 1) e (1, 3). Disegna la retta che passa per entrambi. Prolungandola alle posizioni 2 e 3 ottieni i valori di riparazione 5 e 7.

Ora immagina che arrivino soltanto i punti (2, 5) e (3, 7). Disegna la retta che passa per loro e rileggi l’altezza alle posizioni 0 e 1. Ritrovi 1 e 3. L’informazione necessaria era contenuta nella relazione tra i punti, anche se i due originali erano assenti.

La figura usa una retta ordinaria per rendere il meccanismo visibile. Nei codici Reed–Solomon i calcoli avvengono in un campo finito, un insieme di valori ammessi con regole di calcolo precise. La stessa idea si estende a più punti usando polinomi, cioè formule che possono descrivere curve oltre alle rette.

![Nel primo grafico, i valori originali 1 e 3 definiscono i valori di riparazione 5 e 7. Nel secondo, 5 e 7 ricostruiscono la retta e i valori originali.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-it.webp)

Leggi l’altezza della retta alle posizioni 0 e 1 nel grafico a destra. Ottieni 1 e 3 usando soltanto i due punti di riparazione.

## Che differenza c’è tra un valore mancante e uno sbagliato?

Se il ricevitore sa che una posizione è illeggibile, parla di cancellazione. Se al posto del 3 arriva un 6 apparentemente normale, parla di errore a posizione ignota. In quel caso il decodificatore deve trovare sia il valore giusto sia la posizione da correggere.

Con due valori di parità, un decodificatore Reed–Solomon che supporta entrambi i casi può correggere due cancellazioni oppure un errore a posizione ignota. In generale, nello stesso gruppo, conta due unità di ridondanza per ogni errore di posizione ignota e una per ogni cancellazione. Alcune librerie richiedono che tu indichi già quali pezzi mancano.

![La sequenza inviata è 1, 3, 5, 7. Una riga mostra due posizioni vuote. Un’altra mostra 6 al posto di 3, evidenziato per chi legge il diagramma.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-loss-it.webp)

Nei due casi c’è lo stesso margine di due valori di parità. Nella riga delle cancellazioni si conoscono già i due posti vuoti. Nell’ultima riga, il colore segnala a te il 6 alterato. Il ricevitore deve scoprire che è proprio quello il valore sbagliato.

## Che cosa fanno il controllo e il codice di riparazione?

In un sistema reale puoi aggiungere a ciascun pezzo un valore di controllo, per esempio un CRC. Il ricevitore ricalcola quel valore dai dati arrivati. Quando il controllo fallisce e l’indice del pezzo è noto, il sistema può scartare il pezzo e trattare quel posto come una cancellazione.

La parità serve a ricostruire il contenuto. Aggiungerla prima della trasmissione è un esempio di correzione anticipata degli errori, in inglese forward error correction (FEC). Se arrivano abbastanza pezzi validi, il sistema può completare il gruppo senza aspettare la ritrasmissione dei pezzi persi.

## Dove si usa e quanto costa la protezione?

In una rete che distribuisce lo stesso flusso a più ricevitori, la parità può compensare pacchetti persi. In un archivio distribuito può permettere di ricostruire pezzi conservati su un disco non disponibile. Nei QR code contribuisce a correggere i dati che una lettura ha interpretato male.

Il prezzo è spazio, banda o tempo. Quattro pezzi dati e due di riparazione richiedono sei pezzi da archiviare o trasmettere, il 50% in più rispetto ai soli dati. Su un flusso lungo, il margine si applica al singolo gruppo. Due perdite in gruppi diversi sono una situazione diversa da due perdite concentrate nello stesso gruppo.

## Come si traduce questo in una cassetta TapeBytes?

Il prototipo C60 in modalità DQPSK divide i dati in gruppi con fino a 64 blocchi dati e aggiunge 8 blocchi di riparazione per gruppo. In un gruppo pieno, se arrivano 60 blocchi dati validi e almeno 4 blocchi di riparazione validi, può ricostruire i quattro mancanti.

Con nove blocchi dati mancanti e tutti e otto quelli di riparazione disponibili, quel gruppo resta incompleto. In un gruppo pieno, gli otto blocchi di riparazione aggiungono il 12,5% al numero dei blocchi dati. Segnali di sincronizzazione e altri elementi del formato occupano tempo a parte. La FSK standard di TapeBytes recupera invece i blocchi leggibili dalle copie registrate.

## Quale libreria scegliere per il proprio progetto?

Parti da ciò che ricevi. Se il formato o un controllo a fianco del codice ti dice quali pezzi scartare, cerca una libreria per il recupero da cancellazioni. Se ricevi valori che potrebbero sembrare validi pur essendo errati, cerca un decodificatore che gestisca anche errori a posizione ignota.

I link portano ai progetti o alla documentazione dei manutentori. Prima di combinare due librerie, verifica i parametri del codice, la disposizione di dati e parità e la rappresentazione dei pezzi. Due implementazioni Reed–Solomon possono usare formati diversi.

| Linguaggio o ambiente | Progetto | Che cosa supporta |
| --- | --- | --- |
| Java | [Backblaze JavaReedSolomon](https://github.com/Backblaze/JavaReedSolomon) | Ricostruzione di frammenti marcati come mancanti con decodeMissing. |
| JavaScript / TypeScript | [reed-solomon-erasure.wasm](https://github.com/autonomys/reed-solomon-erasure.wasm) | Recupero da cancellazioni via WebAssembly, per Node.js e browser. |
| Python | [reedsolo](https://pypi.org/project/reedsolo/) | Corregge errori e cancellazioni. Utile per provare entrambi i casi. |
| Rust | [reed-solomon-erasure](https://docs.rs/reed-solomon-erasure/latest/reed_solomon_erasure/) | Genera parità e ricostruisce frammenti mancanti. |
| Go | [klauspost/reedsolomon](https://github.com/klauspost/reedsolomon) | Ricostruisce i frammenti marcati come mancanti con Reconstruct. |
| Deno | [ZXing · @zxing/library](https://github.com/zxing-js/library/blob/master/src/index.ts#L550-L557) | Correzione di simboli con i parametri QR. Verificata in Deno con l’import predefinito da npm:@zxing/library@0.23.0. |
| PHP | [chillerlan/php-qrcode](https://github.com/chillerlan/php-qrcode) | Esempio di codifica e correzione Reed–Solomon nel formato QR. |

## Fonti

- [MIT Lincoln Laboratory, il problema da cui nacque Reed–Solomon](https://www.ll.mit.edu/impact/empowering-digital-communications)
- [Reed e Solomon, articolo originale del 1960](https://epubs.siam.org/doi/10.1137/0108018)
- [NASA, Reed–Solomon nel sorvolo di Urano](https://ntrs.nasa.gov/citations/19860056298)
- [NASA, tempo di propagazione del segnale durante il sorvolo](https://ntrs.nasa.gov/api/citations/19910073731/downloads/19910073731.pdf#page=124)
- [Carnegie Mellon, introduzione ai codici Reed–Solomon](https://www.cs.cmu.edu/~guyb/realworld/reedsolomon/reed_solomon_codes.html)
- [RFC 5510, schemi di correzione anticipata](https://www.rfc-editor.org/rfc/rfc5510.html)
- [Implementazione Reed–Solomon del prototipo TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [Deno, importare moduli da npm](https://docs.deno.com/examples/npm/)
- [Backblaze JavaReedSolomon](https://github.com/Backblaze/JavaReedSolomon)
- [reed-solomon-erasure.wasm](https://github.com/autonomys/reed-solomon-erasure.wasm)
- [reedsolo](https://pypi.org/project/reedsolo/)
- [reed-solomon-erasure](https://docs.rs/reed-solomon-erasure/latest/reed_solomon_erasure/)
- [klauspost/reedsolomon](https://github.com/klauspost/reedsolomon)
- [ZXing · @zxing/library](https://github.com/zxing-js/library/blob/master/src/index.ts#L550-L557)
- [chillerlan/php-qrcode](https://github.com/chillerlan/php-qrcode)

## Guide correlate

- [Come TapeBytes recupera e verifica i dati su musicassetta](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/)
- [Come funziona il prototipo DQPSK stereo di TapeBytes per C60](https://tapebytes.lucasciacca.com/it/guide/dqpsk-stereo-c60/)
- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
