<!-- Language: fr -->

Source: https://tapebytes.lucasciacca.com/fr/guide/vitesse-bande-wow-flutter/

Pourquoi la vitesse de la bande compte pour la récupération — TapeBytes

Voyez comment un petit écart de vitesse décale la lecture des sons et comment TapeBytes tente de la recaler.

[Guides techniques](https://tapebytes.lucasciacca.com/fr/guide/)

# Pourquoi la vitesse de la bande compte pour la récupération

Votre platine tourne à peine plus vite que prévu. La différence peut passer inaperçue à l’oreille, mais TapeBytes peut finir par lire le son suivant. Voici comment il retrouve le rythme.

## Dans ce guide

- [Que se passe-t-il si la bande tourne plus vite ?](https://tapebytes.lucasciacca.com/fr/guide/vitesse-bande-wow-flutter/#section-1)
- [Comment 0,06 % peut-il décaler la lecture de presque cinq sons ?](https://tapebytes.lucasciacca.com/fr/guide/vitesse-bande-wow-flutter/#section-2)
- [Que mesure le son de référence ?](https://tapebytes.lucasciacca.com/fr/guide/vitesse-bande-wow-flutter/#section-3)
- [Comment TapeBytes retrouve-t-il le rythme sans son continu ?](https://tapebytes.lucasciacca.com/fr/guide/vitesse-bande-wow-flutter/#section-4)
- [À quoi ressemble une récupération réussie ?](https://tapebytes.lucasciacca.com/fr/guide/vitesse-bande-wow-flutter/#section-5)
- [Comment distinguer vitesse, saturation et perte du signal ?](https://tapebytes.lucasciacca.com/fr/guide/vitesse-bande-wow-flutter/#section-6)

## Que se passe-t-il si la bande tourne plus vite ?

Les sons deviennent plus aigus et leurs intervalles raccourcissent. Un son de 3 000 Hz peut revenir à 3 001,8 Hz si la vitesse de lecture augmente de 0,06 %.

La vitesse peut également osciller pendant la lecture. Une variation lente s’appelle wow et une variation rapide, flutter. L’écart moyen et les fluctuations locales peuvent tous deux gêner la lecture.

## Comment 0,06 % peut-il décaler la lecture de presque cinq sons ?

En FSK binaire, chaque intervalle, appelé symbole, porte un bit. À 1 200 bit/s il dure environ 0,83 ms. La partie de données d’un bloc de 1 024 octets dure environ 6,83 secondes.

Avec une vitesse supérieure de 0,06 %, les derniers sons arrivent environ 4,1 ms trop tôt. Cela représente presque cinq symboles si la lecture garde le rythme prévu. Multipliez 6,83 par 0,0006 puis convertissez en millisecondes.

![Un écart constant de 0,06 % cumule 4,10 ms en 6,83 secondes sur un bloc FSK, soit presque cinq symboles.](https://tapebytes.lucasciacca.com/guide-figures/timing-fr.webp)

La courbe monte parce que l’écart s’accumule. Le trait pointillé donne la durée d’un symbole pour comparer avec l’écart en fin de bloc.

## Que mesure le son de référence ?

Le son de départ aide à corriger l’écart moyen. Un son de référence continu à 3 000 Hz à droite, avec les données à gauche, permet aussi de suivre les variations pendant la lecture.

Pour utiliser la référence, gardez les canaux séparés. En données stéréo, les deux canaux portent des données et la recherche du rythme s’appuie sur leurs sons.

## Comment TapeBytes retrouve-t-il le rythme sans son continu ?

S’il manque un bloc, TapeBytes revient aux sons des données. Il essaie de décaler les intervalles de lecture et cherche les positions où un son ressort clairement.

Le bloc obtenu doit encore passer le CRC, une valeur de contrôle enregistrée avec les données. Un déplacement peut rester insuffisant si une partie du signal a disparu.

![Pour 0, 1, 0, une lecture en retard déborde du son central sur le suivant. La fenêtre recalée reste dans le son du milieu.](https://tapebytes.lucasciacca.com/guide-figures/timing-windows-fr.webp)

La bande contient toujours les trois sons. En reculant la fenêtre, TapeBytes peut lire le son central seul.

## À quoi ressemble une récupération réussie ?

Dans un essai de développement, la première lecture a trouvé 115 des 116 blocs distincts, malgré deux copies. TapeBytes a trouvé le bloc manquant en cherchant un peu avant et après sa position attendue.

Dans cette capture, l’archive complète a passé les contrôles. Suivez le compteur pour comprendre les tentatives et vérifiez le fichier obtenu pour évaluer votre essai.

## Comment distinguer vitesse, saturation et perte du signal ?

Comparez le WAV généré à la capture. Un son de référence décalé peut indiquer un changement de vitesse. Des crêtes aplaties suggèrent une saturation. Une chute brutale de niveau peut signaler une perte de signal.

Si le WAV d’origine fonctionne, essayez une nouvelle capture avec les deux canaux séparés et un niveau qui préserve les crêtes. Gardez les captures pour comparer.

![Le même son intact, avec des crêtes aplaties par saturation et avec un passage sans signal.](https://tapebytes.lucasciacca.com/guide-figures/signal-damage-fr.webp)

Comparez le son original avec les deux défauts. La saturation aplatit les crêtes. Une perte de signal efface un morceau de l’onde.

## Sources

- [Audio Precision, mesure du wow et du flutter](https://www.audioprecision.com/fileadmin-ap/technical-library/AP-8211.0043_ATS1-A_Users_Manual.pdf#page=100)
- [GNU Radio, synchronisation des symboles](https://wiki.gnuradio.org/index.php/Symbol_Sync)
- [Dire Wolf, code du démodulateur AFSK](https://github.com/wb2osz/direwolf/blob/master/src/demod_afsk.c)
- [Recalage des sons FSK dans TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/fsk-timing.js)

## Guides associés

- [Comment récupérer des fichiers depuis un WAV de cassette](https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/)
- [Comment fonctionnent la FSK et la 4-FSK sur cassette](https://tapebytes.lucasciacca.com/fr/guide/modulation-fsk-4fsk/)
- [Canaux de la cassette : données stéréo, référence et mono](https://tapebytes.lucasciacca.com/fr/guide/canaux-stereo-reference-mono/)
- [Comment TapeBytes récupère et vérifie les données sur cassette](https://tapebytes.lucasciacca.com/fr/guide/copies-crc-reed-solomon/)

[Ouvrir le décodeur audio pour cassette](https://tapebytes.lucasciacca.com/fr/decode/)
