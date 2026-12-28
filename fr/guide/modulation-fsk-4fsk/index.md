<!-- Language: fr -->

Source: https://tapebytes.lucasciacca.com/fr/guide/modulation-fsk-4fsk/

Comment fonctionnent la FSK et la 4-FSK sur cassette — TapeBytes

Suivez une suite de bits et voyez comment quatre sons permettent de transmettre plus de données que deux.

[Guides techniques](https://tapebytes.lucasciacca.com/fr/guide/)

# Comment fonctionnent la FSK et la 4-FSK sur cassette

TapeBytes peut utiliser un son grave pour 0 et un aigu pour 1. Voyons comment cette règle fonctionne et ce qui change avec quatre sons.

## Dans ce guide

- [Comment un son peut-il représenter une donnée ?](https://tapebytes.lucasciacca.com/fr/guide/modulation-fsk-4fsk/#section-1)
- [Que peut-on transmettre avec deux sons ?](https://tapebytes.lucasciacca.com/fr/guide/modulation-fsk-4fsk/#section-2)
- [Pourquoi quatre sons transmettent-ils deux fois plus ?](https://tapebytes.lucasciacca.com/fr/guide/modulation-fsk-4fsk/#section-3)
- [Quelle est la différence entre fréquence et débit ?](https://tapebytes.lucasciacca.com/fr/guide/modulation-fsk-4fsk/#section-4)
- [Quel profil essayer sur ma platine ?](https://tapebytes.lucasciacca.com/fr/guide/modulation-fsk-4fsk/#section-5)

## Comment un son peut-il représenter une donnée ?

Pour envoyer 0, 1, 0, faites entendre un son grave, un aigu et un grave, si le lecteur connaît la règle. Chaque choix occupe un intervalle, ce qui aide à trouver le suivant.

Changer la fréquence du son pour transmettre des données s’appelle la modulation par déplacement de fréquence (FSK). Les hertz (Hz) indiquent le nombre de cycles du son par seconde.

## Que peut-on transmettre avec deux sons ?

En FSK binaire, TapeBytes utilise 1 200 Hz pour 0 et 2 400 Hz pour 1. Le choix envoyé dans un intervalle est un symbole. Avec deux fréquences, chaque symbole porte un bit. Un octet demande huit intervalles.

À 1 200 bit/s, il y a 1 200 intervalles par seconde. Chacun prend environ 0,83 milliseconde.

![Trois intervalles égaux pour 0, 1, 0. Les deux intervalles aux extrémités ont un cycle et celui du milieu en a deux.](https://tapebytes.lucasciacca.com/guide-figures/binary-tones-fr.webp)

De gauche à droite, le son du milieu effectue deux cycles pendant que le grave en effectue un.

## Pourquoi quatre sons transmettent-ils deux fois plus ?

Quatre fréquences donnent une paire de bits par symbole : 1 200 Hz pour 00, 2 400 Hz pour 01, 3 600 Hz pour 10 et 4 800 Hz pour 11. La suite 00011011 prend quatre intervalles. On peut aussi écrire cet octet 0x1B.

Sur le graphique, comparez le nombre d’oscillations dans des intervalles de même durée. Le son aigu comporte davantage de cycles pendant le même temps.

| Bits du symbole | Son en 4-FSK à 2 400 bit/s |
| --- | --- |
| 00 | 1 200 Hz |
| 01 | 2 400 Hz |
| 10 | 3 600 Hz |
| 11 | 4 800 Hz |

![Forme d’onde de l’octet 0x1B. Quatre intervalles égaux représentent 00 à 1 200 Hz, 01 à 2 400 Hz, 10 à 3 600 Hz et 11 à 4 800 Hz.](https://tapebytes.lucasciacca.com/guide-figures/fsk-fr.webp)

Les quatre bandes ont la même durée. Le son de chacune représente la paire de bits indiquée au-dessus.

## Quelle est la différence entre fréquence et débit ?

Les hertz comptent les cycles du son. Les bauds comptent les choix de symbole par seconde. Les bits par seconde mesurent la quantité d’information portée par ces choix.

La FSK à 1 200 bit/s et la 4-FSK à 2 400 bit/s font chacune 1 200 choix par seconde. En 4-FSK, chaque choix porte deux bits.

## Quel profil essayer sur ma platine ?

Commencez par un petit fichier et deux sons. Vérifiez le WAV puis la bande. Si vous obtenez le fichier, essayez la 4-FSK avec la même installation et comparez la durée et les données récupérées.

Une platine peut affaiblir les sons aigus. Le débit utilisable est celui qui permet de retrouver le fichier entier. Dans le tableau, un échantillon indique le niveau du son à un instant. Le WAV en garde 48 000 par seconde et par canal.

| Profil | Débit de données par canal | Débit de symboles | Échantillons par intervalle à 48 kHz | Fréquences en Hz |
| --- | --- | --- | --- | --- |
| FSK 300 | 300 bit/s | 300 baud | 160 | 1 200 / 2 400 |
| FSK 600 | 600 bit/s | 600 baud | 80 | 1 200 / 2 400 |
| FSK 1 200 | 1 200 bit/s | 1 200 baud | 40 | 1 200 / 2 400 |
| 4-FSK 1 200 | 1 200 bit/s | 600 baud | 80 | 1 200 / 1 800 / 2 400 / 3 000 |
| 4-FSK 2 400 | 2 400 bit/s | 1 200 baud | 40 | 1 200 / 2 400 / 3 600 / 4 800 |

## Sources

- [Code TapeBytes de codage FSK et de gestion des blocs](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Microchip TB3350, modulation et démodulation FSK](https://ww1.microchip.com/downloads/aemDocuments/documents/MCU08/ApplicationNotes/ApplicationNotes/TB3350-Freq-shitKeyModDemodulation-TCPeriph-AVR-EB-DS90003350.pdf)
- [GNU Radio, synchronisation des symboles](https://wiki.gnuradio.org/index.php/Symbol_Sync)

## Guides associés

- [Comment TapeBytes transforme un fichier en audio pour cassette](https://tapebytes.lucasciacca.com/fr/guide/convertir-fichiers-en-audio/)
- [Ce que WAV et PCM stockent pour l’audio sur cassette](https://tapebytes.lucasciacca.com/fr/guide/format-wav-pcm/)
- [Comment récupérer des fichiers depuis un WAV de cassette](https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/)
- [Pourquoi la vitesse de la bande compte pour la récupération](https://tapebytes.lucasciacca.com/fr/guide/vitesse-bande-wow-flutter/)
- [Combien de données tiennent sur une cassette C60 ou C90 ?](https://tapebytes.lucasciacca.com/fr/guide/capacite-de-stockage-cassette/)

[Estimer la capacité dans Encoder](https://tapebytes.lucasciacca.com/fr/encode/)
