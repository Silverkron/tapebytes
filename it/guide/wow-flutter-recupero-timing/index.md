<!-- Language: it -->

Source: https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/

Perché la velocità del nastro conta per il recupero dei dati — TapeBytes

Scopri perché una lieve variazione della velocità del nastro può far perdere dati e come TapeBytes prova a recuperarli.

[Guide tecniche](https://tapebytes.lucasciacca.com/it/guide/)

# Perché la velocità del nastro conta per il recupero dei dati

La tua piastra riproduce il nastro appena più in fretta del previsto. All’ascolto potresti accorgertene a fatica, ma TapeBytes può finire a leggere il tono successivo. Vediamo come ritrova il ritmo della registrazione.

## In questa guida

- [Che cosa cambia quando il nastro gira più in fretta?](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/#section-1)
- [Come può lo 0,06% spostare la lettura di quasi cinque toni?](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/#section-2)
- [Che cosa misura il tono di riferimento?](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/#section-3)
- [Come si riallinea TapeBytes senza il tono continuo?](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/#section-4)
- [Che cosa significa un recupero riuscito?](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/#section-5)
- [Come distinguo ritardo, volume e perdita di segnale?](https://tapebytes.lucasciacca.com/it/guide/wow-flutter-recupero-timing/#section-6)

## Che cosa cambia quando il nastro gira più in fretta?

I toni diventano più acuti e ogni tratto di suono finisce un po’ prima. Per esempio, un tono registrato a 3.000 Hz può riapparire a 3.001,8 Hz se la riproduzione è più veloce dello 0,06%.

Lo scarto può anche cambiare mentre il nastro scorre. Un’oscillazione lenta della velocità si chiama wow, una rapida si chiama flutter. Per leggere bene contano sia la velocità media sia queste variazioni locali.

## Come può lo 0,06% spostare la lettura di quasi cinque toni?

Nella FSK binaria ogni breve tratto di tono porta un bit. Quel tratto si chiama simbolo e dura circa 0,83 millisecondi a 1.200 bit/s. Un blocco di dati da 1 KiB, cioè 1.024 byte, richiede circa 6,83 secondi per la sola parte dati.

Se la piastra corre dello 0,06% più veloce, gli ultimi toni arrivano circa 4,1 millisecondi in anticipo. Per una lettura che procede sempre allo stesso ritmo, sono quasi cinque simboli. Il grafico mostra come la differenza cresce nel corso di un solo blocco. Per rifare il conto, moltiplica 6,83 secondi per 0,0006 e converti il risultato in millisecondi.

![Grafico di uno scarto costante dello 0,06%: da zero a 4,10 ms in un blocco FSK da 6,83 secondi, circa cinque simboli.](https://tapebytes.lucasciacca.com/guide-figures/timing-it.webp)

La linea sale perché lo scarto si somma durante la lettura. Usa il tratteggio, pari alla durata di un simbolo, per confrontarlo con lo scarto alla fine del blocco.

## Che cosa misura il tono di riferimento?

Il tono di apertura aiuta TapeBytes a stimare lo scarto medio e a correggere l’intera lettura di una stessa proporzione. Quando attivi anche Tono di riferimento in Stereo, TapeBytes scrive a destra un tono continuo a 3.000 Hz e a sinistra i dati.

Misurando più volte il tono continuo, TapeBytes può seguire variazioni che cambiano durante la riproduzione. Per questa correzione entrambi i canali devono arrivare separati e il tono deve essere leggibile. Una registrazione in Dati stereo usa entrambi i canali per i dati.

## Come si riallinea TapeBytes senza il tono continuo?

Se una lettura lascia un blocco mancante, TapeBytes torna ai toni dei dati e prova a spostare di poco gli intervalli in cui li legge. Cerca punti in cui un tono emerge chiaramente e può adattare la posizione man mano che il ritmo cambia.

Ogni nuovo risultato deve far tornare il CRC, un valore di controllo registrato insieme al blocco. Se l’audio è scomparso in un tratto di nastro, spostare la lettura può lasciare comunque dati mancanti.

![Su tre toni 0, 1, 0, una lettura in ritardo attraversa il confine tra il tono centrale e il successivo. La finestra corretta resta nel tono centrale.](https://tapebytes.lucasciacca.com/guide-figures/timing-windows-it.webp)

Il nastro contiene ancora tutti e tre i toni. Spostando indietro l’intervallo di ascolto, TapeBytes può leggere il tono centrale senza prendere parte del successivo.

## Che cosa significa un recupero riuscito?

In una prova di sviluppo, una prima lettura ha trovato 115 dei 116 pezzi distinti. La registrazione conteneva due copie per pezzo. TapeBytes ha cercato il pezzo mancante poco prima e poco dopo il punto previsto e ha ottenuto una lettura valida.

L’archivio completo ha superato i controlli finali in quella cattura. Usa il conteggio dei blocchi per seguire i tentativi e verifica il file recuperato per stabilire se la prova è riuscita.

## Come distinguo ritardo, volume e perdita di segnale?

Confronta il WAV originale con la cattura. Un tono di riferimento spostato suggerisce un cambio di velocità. Picchi appiattiti indicano possibile saturazione, cioè un livello più alto di quello che l’ingresso può rappresentare. Un calo improvviso può indicare che una parte del segnale è andata persa.

Se il WAV originale funziona, prova una nuova cattura con i canali separati e con un livello che non appiattisca i picchi. Conserva la cattura originale per confrontare i risultati.

![Lo stesso tono appare integro, con le cime e i fondi appiattiti dalla saturazione, e con un tratto piatto dove il segnale scompare.](https://tapebytes.lucasciacca.com/guide-figures/signal-damage-it.webp)

Confronta il tono originale con i due difetti. Nella saturazione i picchi si appiattiscono. Durante una caduta di segnale sparisce un intero tratto di oscillazione.

## Fonti

- [Audio Precision, manuale ATS-1 Access e misure di wow e flutter](https://www.audioprecision.com/fileadmin-ap/technical-library/AP-8211.0043_ATS1-A_Users_Manual.pdf#page=100)
- [GNU Radio, sincronizzazione dei simboli](https://wiki.gnuradio.org/index.php/Symbol_Sync)
- [Dire Wolf, sorgente del demodulatore AFSK](https://github.com/wb2osz/direwolf/blob/master/src/demod_afsk.c)
- [TapeBytes, sorgente del recupero del timing](https://github.com/Silverkron/tapebytes/blob/main/src/assets/fsk-timing.js)

## Guide correlate

- [Come si decodifica un WAV da musicassetta per tornare ai file](https://tapebytes.lucasciacca.com/it/guide/decodificare-wav-da-cassetta/)
- [Come funzionano FSK e 4-FSK nell’audio per musicassetta](https://tapebytes.lucasciacca.com/it/guide/modulazione-fsk-4fsk-audio/)
- [Stereo dati, riferimento a 3 kHz o mono: i canali della musicassetta](https://tapebytes.lucasciacca.com/it/guide/canali-stereo-riferimento-mono/)
- [Come TapeBytes recupera e verifica i dati su musicassetta](https://tapebytes.lucasciacca.com/it/guide/copie-crc-reed-solomon/)

[Apri il decoder per musicassetta](https://tapebytes.lucasciacca.com/it/decode/)
