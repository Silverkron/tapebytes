<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/

Formato WAV e PCM: dai campioni digitali all’audio per cassetta — TapeBytes

Scopri che cosa significano 48 kHz e 16 bit e perché un piccolo file di testo produce un WAV molto più grande.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Formato WAV e PCM: dai campioni digitali all’audio per cassetta

Il WAV di prova dura circa quattro secondi e occupa circa 385 kB. Da quel suono TapeBytes recupera un testo di 15 byte. Per capire la differenza, vediamo che cosa viene salvato nel WAV.

## In questa guida

- [Che cosa c’è dentro un WAV?](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/#section-1)
- [Che cosa mi dicono 48 kHz e 16 bit?](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/#section-2)
- [Come sa il lettore dove comincia l’audio?](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/#section-3)
- [Perché il WAV è molto più grande del testo?](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/#section-4)
- [Come salvo un WAV registrato dalla piastra?](https://tapebytes.lucasciacca.com/it/guide/formato-wav-pcm/#section-5)

## Verifica l’esempio

[Scarica il testo originale](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Scarica il WAV di prova](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## Che cosa c’è dentro un WAV?

Il WAV contiene i numeri necessari a riprodurre il suono. Ogni numero descrive il livello del segnale in un preciso istante e prende il nome di campione. Una parte iniziale del file, detta intestazione, dice al lettore come interpretare quei numeri.

TapeBytes genera toni a partire dai dati del file e salva i valori dei campioni direttamente. Questa rappresentazione si chiama PCM, da pulse-code modulation. Un lettore audio riproduce i toni. Per recuperare il testo, TapeBytes interpreta anche le regole con cui quei toni rappresentano i dati.

## Che cosa mi dicono 48 kHz e 16 bit?

48 kHz significa che TapeBytes salva 48.000 campioni al secondo per canale, uno ogni 20,83 milionesimi di secondo. A questa frequenza un ciclo del tono di 1.200 Hz occupa 40 campioni. Un ciclo del tono di 2.400 Hz ne occupa 20.

16 bit indica lo spazio usato per scrivere il valore di ogni campione, pari a due byte. In mono, a ogni istante c’è un solo valore. In stereo trovi prima il valore del canale sinistro, poi quello del destro. La coppia occupa quattro byte. Il grafico ingrandisce un breve tratto, quello in cui TapeBytes invia il primo valore dei dati con un tono.

![Grafico dei primi 24 campioni di un tono dati del WAV di prova.](https://tapebytes.lucasciacca.com/guide-figures/wav-pcm-it.webp)

Ogni punto rappresenta un valore salvato nel WAV di prova. Usa la linea per seguire come cambia il livello del segnale da un campione al successivo.

## Come sa il lettore dove comincia l’audio?

Il formato organizza le informazioni in sezioni con un nome e una dimensione. Nel WAV di prova la sigla RIFF apre il file. La sezione fmt descrive come sono salvati i campioni e la sezione data li contiene.

Il WAV generato da TapeBytes ha 44 byte prima dei campioni. Un altro WAV può contenere sezioni aggiuntive, quindi un lettore cerca la sezione data seguendo le lunghezze dichiarate anziché partire sempre dallo stesso byte.

![Nel WAV di prova RIFF parte dal byte 0, fmt dal byte 12, la sezione data dal byte 36 e i campioni dal byte 44.](https://tapebytes.lucasciacca.com/guide-figures/wav-header-it.webp)

Il lettore incontra prima le informazioni sul suono e poi i campioni. In questo WAV il byte 44 è il primo dei 385.280 byte di campioni.

## Perché il WAV è molto più grande del testo?

Moltiplica 48.000 istanti al secondo per due byte in mono o quattro in stereo. Ottieni rispettivamente 96.000 o 192.000 byte al secondo di audio. Il tempo dei toni di apertura e dei controlli occupa spazio come il tempo dei toni che rappresentano il testo.

L’esempio mono contiene 192.640 campioni. Con due byte per campione e 44 byte iniziali ottieni 385.324 byte. I 15 byte del testo si ricostruiscono dalla sequenza dei toni.

| PCM a 48 kHz e 16 bit | Byte per istante | Byte audio al secondo |
| --- | --- | --- |
| Mono | 2 | 96.000 |
| Stereo | 4 | 192.000 |

## Come salvo un WAV registrato dalla piastra?

Esporta la cattura in WAV PCM. Se la registrazione ha due canali, mantienili separati. Evita la compressione audio con perdita e la riduzione del rumore prima della decodifica, perché possono alterare proprio i toni che TapeBytes deve leggere.

Se l’interfaccia ha acquisito a 44.100 campioni al secondo, conserva quella frequenza nel file. TapeBytes può adattare i campioni alla propria frequenza di lettura. Cambiare soltanto il numero dichiarato a 48.000 farebbe riprodurre il suono più velocemente.

## Fonti

- [Riferimento Microsoft per RIFF, WAVE, fmt e data](https://learn.microsoft.com/en-us/windows/win32/xaudio2/resource-interchange-file-format--riff-)
- [Riferimento Microsoft WAVEFORMATEX sui campi di campionamento](https://learn.microsoft.com/en-us/windows/win32/wmdm/-waveformatex)
- [Descrizione del formato WAVE con PCM lineare della Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000002.shtml)
- [Scrittura dei WAV stereo e mono in TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)

## Guide correlate

- [Come TapeBytes trasforma un file in audio per cassetta](https://tapebytes.lucasciacca.com/it/guide/codificare-file-in-audio/)
- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/)
- [Come funzionano FSK e 4-FSK nell’audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/)
- [Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/)

[Stima la capacità in Codifica](https://tapebytes.lucasciacca.com/it/encode/)
