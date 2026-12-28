<!-- Language: fr -->

Source: https://tapebytes.lucasciacca.com/fr/guide/prototype-c60-dqpsk-stereo/

Comment fonctionne le prototype C60 en DQPSK stéréo — TapeBytes

Découvrez pourquoi le prototype C60 estime 4,28 Mo et comment comparer cette capacité à ce que votre platine restitue.

[Guides techniques](https://tapebytes.lucasciacca.com/fr/guide/)

# Comment fonctionne le prototype C60 en DQPSK stéréo

À 6 000 bit/s par canal, le prototype C60 estime environ 4,28 Mo sur les deux faces. Ce mode est expérimental. Voyons d’où vient l’estimation et quoi vérifier sur bande.

## Dans ce guide

- [Qu’essaie-t-on avec le prototype ?](https://tapebytes.lucasciacca.com/fr/guide/prototype-c60-dqpsk-stereo/#section-1)
- [Comment un son porte-t-il des données sans changer de fréquence ?](https://tapebytes.lucasciacca.com/fr/guide/prototype-c60-dqpsk-stereo/#section-2)
- [Comment TapeBytes trouve-t-il le début du paquet ?](https://tapebytes.lucasciacca.com/fr/guide/prototype-c60-dqpsk-stereo/#section-3)
- [Que se passe-t-il si une portion de bande est abîmée ?](https://tapebytes.lucasciacca.com/fr/guide/prototype-c60-dqpsk-stereo/#section-4)
- [Qu’enregistre-t-on sur chaque face ?](https://tapebytes.lucasciacca.com/fr/guide/prototype-c60-dqpsk-stereo/#section-5)
- [Combien tient sur une C60 ?](https://tapebytes.lucasciacca.com/fr/guide/prototype-c60-dqpsk-stereo/#section-6)
- [Comment comparer les deux débits sur ma platine ?](https://tapebytes.lucasciacca.com/fr/guide/prototype-c60-dqpsk-stereo/#section-7)

## Qu’essaie-t-on avec le prototype ?

Le format standard choisit un son par intervalle. Le prototype en utilise plusieurs à la fois sur les deux canaux. Cela augmente la quantité de données envoyée pendant le même temps.

Vous pouvez vérifier le WAV généré dans Décoder. Pour tester la platine, enregistrez le son sur bande et capturez aussi la lecture stéréo.

## Comment un son porte-t-il des données sans changer de fréquence ?

La phase indique la position dans le cycle d’un son. Imaginez une aiguille qui tourne. L’avancer d’un quart de tour change sa position de 90 degrés, sans changer sa vitesse de rotation.

Chaque paire de bits choisit l’un de quatre changements de phase entre deux intervalles. Cette modulation de phase différentielle en quadrature s’appelle DQPSK. Avec 20 sons, deux bits par son et 150 intervalles par seconde, le profil rapide envoie 6 000 bit/s par canal avant les contrôles.

![Deux courbes du même son montrent une crête qui arrive un quart de cycle plus tôt sur la seconde.](https://tapebytes.lucasciacca.com/guide-figures/phase-shift-fr.webp)

Comparez les points colorés. Une avance de 90 degrés déplace la crête d’un quart de cycle. Le nombre d’oscillations pendant la même durée reste identique.

## Comment TapeBytes trouve-t-il le début du paquet ?

Un paquet est une portion de signal qui transporte un bloc. Il commence par deux impulsions séparées par une pause. Ces repères aident TapeBytes à trouver les données.

À la suite des impulsions, un son pilote à 6 000 Hz accompagne les données sur chaque canal et aide à rester calé. Gardez les canaux séparés et évitez d’écraser les crêtes à l’enregistrement.

![Crêtes d’un paquet généré. Une pause sépare les deux impulsions avant les sons des données et le pilote.](https://tapebytes.lucasciacca.com/guide-figures/packet-start-fr.webp)

Les deux impulsions indiquent où chercher le départ. Les crêtes bleues montrent le passage où le pilote accompagne les données.

## Que se passe-t-il si une portion de bande est abîmée ?

Le prototype ajoute huit blocs de réparation par groupe de 64 blocs de données au maximum. Il les calcule à partir des données du groupe avec Reed–Solomon.

Dans un groupe plein, 64 blocs valides sur 72 peuvent suffire. Une coupure prolongée ou la perte d’un canal entier peut dépasser la marge de réparation. TapeBytes propose les fichiers après les contrôles.

## Qu’enregistre-t-on sur chaque face ?

TapeBytes prépare les fichiers dans une archive. Si le navigateur le permet, il essaie gzip et Brotli, deux méthodes de compression sans perte, et garde une version comprimée seulement si elle est plus petite.

Si l’archive tient sur une face, téléchargez le WAV A. Si elle en demande deux, enregistrez chaque WAV sur sa face. Vous pourrez ouvrir les captures dans Décoder dans n’importe quel ordre.

## Combien tient sur une C60 ?

Une C60 nominale offre 30 minutes par face. Avec deux canaux à 6 000 bit/s, le logiciel estime 2,14 Mo par face, soit environ 4,28 Mo au total, en comptant les signaux de synchronisation et de réparation.

Comparez les deux débits sur le graphique. La compression et les informations nécessaires pour reconstruire les fichiers expliquent que leur taille d’origine diffère de celle de l’archive.

| Débit par canal | Octets préparés par face de C60 | Octets préparés sur deux faces |
| --- | --- | --- |
| 4 800 bit/s | 1 742 808 | 3 485 616 |
| 6 000 bit/s | 2 140 120 | 4 280 240 |

![Deux barres comparent la capacité d’une face de C60. À 4 800 bit/s elle atteint environ 1,743 Mo et à 6 000 bit/s 2,140 Mo.](https://tapebytes.lucasciacca.com/guide-figures/dqpsk-fr.webp)

Comparez les deux débits sur la même face de 30 minutes. Dans ce graphique, un Mo vaut un million d’octets.

## Comment comparer les deux débits sur ma platine ?

Dans Encoder, ouvrez le prototype, générez un WAV avec un petit fichier, vérifiez-le puis enregistrez-le. Capturez la lecture de la cassette avec les canaux séparés et ouvrez la capture dans Décoder.

Répétez à 4 800 et 6 000 bit/s avec les mêmes niveaux et branchements. Comparez la durée et les fichiers récupérés. Le logiciel estime la capacité et l’essai sur bande mesure le résultat sur votre matériel.

## Sources

- [MathWorks, modulation DQPSK](https://www.mathworks.com/help/comm/ref/dqpskmodulatorbaseband.html)
- [Implémentation du modem DQPSK dans TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-modem.js)
- [Capacité et réparation du prototype C60 dans TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [Tests de récupération du prototype C60](https://github.com/Silverkron/tapebytes/blob/main/tests/turbo.test.mjs)

## Guides associés

- [Qu’est-ce que Reed–Solomon et comment récupère-t-il les données perdues ?](https://tapebytes.lucasciacca.com/fr/guide/code-reed-solomon/)
- [Combien de données tiennent sur une cassette C60 ou C90 ?](https://tapebytes.lucasciacca.com/fr/guide/capacite-de-stockage-cassette/)
- [Comment fonctionnent la FSK et la 4-FSK sur cassette](https://tapebytes.lucasciacca.com/fr/guide/modulation-fsk-4fsk/)
- [Pourquoi la vitesse de la bande compte pour la récupération](https://tapebytes.lucasciacca.com/fr/guide/vitesse-bande-wow-flutter/)
- [Canaux de la cassette : données stéréo, référence et mono](https://tapebytes.lucasciacca.com/fr/guide/canaux-stereo-reference-mono/)
- [Comment TapeBytes récupère et vérifie les données sur cassette](https://tapebytes.lucasciacca.com/fr/guide/copies-crc-reed-solomon/)
- [Ce que WAV et PCM stockent pour l’audio sur cassette](https://tapebytes.lucasciacca.com/fr/guide/format-wav-pcm/)

[Estimer la capacité dans Encoder](https://tapebytes.lucasciacca.com/fr/encode/)
