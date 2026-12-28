<!-- Language: fr -->

Source: https://tapebytes.lucasciacca.com/fr/guide/capacite-de-stockage-cassette/

Combien de données tiennent sur une cassette C60 ou C90 ? — TapeBytes

Estimez la capacité par face et comparez la place disponible en mono, en stéréo et avec deux copies.

[Guides techniques](https://tapebytes.lucasciacca.com/fr/guide/)

# Combien de données tiennent sur une cassette C60 ou C90 ?

À 2 400 bit/s sur chacun des deux canaux de données, TapeBytes estime qu’une face de C90 peut accueillir environ 1,19 Mo d’archive avec une seule copie. Voyons comment les réglages changent ce résultat.

## Dans ce guide

- [De combien de temps dispose-t-on par face ?](https://tapebytes.lucasciacca.com/fr/guide/capacite-de-stockage-cassette/#section-1)
- [Comment le débit, les canaux et les copies changent-ils la capacité ?](https://tapebytes.lucasciacca.com/fr/guide/capacite-de-stockage-cassette/#section-2)
- [Quelles capacités TapeBytes estime-t-il ?](https://tapebytes.lucasciacca.com/fr/guide/capacite-de-stockage-cassette/#section-3)
- [Pourquoi tient-on moins de données que dans le premier calcul ?](https://tapebytes.lucasciacca.com/fr/guide/capacite-de-stockage-cassette/#section-4)
- [Comment choisir mes réglages ?](https://tapebytes.lucasciacca.com/fr/guide/capacite-de-stockage-cassette/#section-5)

## De combien de temps dispose-t-on par face ?

C60 et C90 désignent la durée nominale totale. Comptez respectivement 30 et 45 minutes par face. Dans Encoder, indiquez la durée de la face et prévoyez de la marge si la bande est déjà utilisée ou si l’enregistrement approche de la fin.

Avec les profils standard, préparez un WAV par face. La capacité de la cassette désigne les données transportées. Le WAV sur l’ordinateur stocke les échantillons de toute la durée du son.

## Comment le débit, les canaux et les copies changent-ils la capacité ?

Une face de C60 dure 1 800 secondes. À 2 400 bit/s, un canal pourrait transporter 1 800 × 2 400 ÷ 8 = 540 000 octets avant de compter les pauses et les contrôles.

Avec des données à gauche et à droite, les deux canaux travaillent en même temps. Avec un son de référence à droite, seul le gauche porte les fichiers. Une deuxième copie prend du temps pour renvoyer les mêmes données.

## Quelles capacités TapeBytes estime-t-il ?

Le tableau utilise la 4-FSK à 2 400 bit/s par canal. Ce profil représente les données avec quatre fréquences. Les chiffres supposent la durée nominale et une introduction parlée désactivée.

L’archive contient les fichiers et les informations nécessaires pour les retrouver. La dernière colonne additionne deux faces avec les mêmes réglages. Le graphique compte un million d’octets par Mo.

| Cassette | Canaux de données | Copies | Octets d’archive par face | Octets d’archive sur deux faces |
| --- | --- | --- | --- | --- |
| C60 | 1 | 1 | 397 079 | 794 158 |
| C60 | 1 | 2 | 198 539 | 397 078 |
| C60 | 2 | 1 | 793 367 | 1 586 734 |
| C60 | 2 | 2 | 396 288 | 792 576 |
| C90 | 1 | 1 | 595 881 | 1 191 762 |
| C90 | 1 | 2 | 297 940 | 595 880 |
| C90 | 2 | 1 | 1 190 825 | 2 381 650 |
| C90 | 2 | 2 | 594 944 | 1 189 888 |

![Capacité par face en 4-FSK stéréo. C60 : 0,793 Mo avec une copie et 0,396 Mo avec deux. C90 : 1,191 Mo avec une et 0,595 Mo avec deux.](https://tapebytes.lucasciacca.com/guide-figures/capacity-fr.webp)

Comparez les barres d’une même cassette pour voir la place prise par la seconde copie. L’estimation porte sur l’archive complète.

## Pourquoi tient-on moins de données que dans le premier calcul ?

Les données sont découpées en morceaux numérotés de 1 024 octets au maximum. Chaque morceau est précédé d’une pause, d’un motif reconnaissable et d’un en-tête. Ces éléments prennent environ 1,22 seconde, même pour un dernier morceau court.

Les noms, tailles et valeurs de contrôle prennent aussi de la place. Une introduction parlée prend du temps. Deux ensembles de fichiers de même taille peuvent donc produire des WAV de durées différentes.

![Pour un bloc plein, la partie initiale dure 1,223 seconde et les 1 024 octets de données prennent 3,413 secondes.](https://tapebytes.lucasciacca.com/guide-figures/block-anatomy-fr.webp)

Le segment violet reste nécessaire avec un bloc court. Le bleu correspond à un bloc plein à 2 400 bit/s.

## Comment choisir mes réglages ?

Ajoutez vos vrais fichiers dans Encoder et comparez la durée estimée au temps disponible. Faites un court essai avec les mêmes réglages et vérifiez que la platine permet de récupérer tout le fichier.

Le prototype C60 utilise un autre format. À 6 000 bit/s par canal, il estime environ 4,28 Mo de données préparées sur les deux faces. Son guide explique comment vérifier cette estimation sur bande.

## Sources

- [Code TapeBytes de codage FSK et de gestion des blocs](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Capacité et réparation du prototype C60 dans TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [Modes audio et capacité dans TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/docs/audio-modes.md)

## Guides associés

- [Canaux de la cassette : données stéréo, référence et mono](https://tapebytes.lucasciacca.com/fr/guide/canaux-stereo-reference-mono/)
- [Comment fonctionnent la FSK et la 4-FSK sur cassette](https://tapebytes.lucasciacca.com/fr/guide/modulation-fsk-4fsk/)
- [Comment fonctionne le prototype C60 en DQPSK stéréo](https://tapebytes.lucasciacca.com/fr/guide/prototype-c60-dqpsk-stereo/)

[Estimer la capacité dans Encoder](https://tapebytes.lucasciacca.com/fr/encode/)
