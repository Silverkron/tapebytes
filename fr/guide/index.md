<!-- Language: fr -->

Source: https://tapebytes.lucasciacca.com/fr/guide/

Données sur cassette : guide et capacité — TapeBytes

Apprenez à enregistrer et récupérer des fichiers sur cassette, à estimer la capacité des C60 et C90 et à choisir entre FSK et DQPSK stéréo expérimental.

MANUEL / AVANT D’ENREGISTRER

# Comment stocker des données sur cassette audio

## Guides techniques

- [Comment TapeBytes transforme un fichier en audio pour cassette](https://tapebytes.lucasciacca.com/fr/guide/convertir-fichiers-en-audio/) Suivez un petit fichier texte jusqu’au WAV à enregistrer, puis essayez de récupérer son contenu d’origine.

- [Ce que WAV et PCM stockent pour l’audio sur cassette](https://tapebytes.lucasciacca.com/fr/guide/format-wav-pcm/) Découvrez ce que signifient 48 kHz et 16 bits et pourquoi le WAV de test pèse plus que le texte qu’il transporte.

- [Comment récupérer des fichiers depuis un WAV de cassette](https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/) Essayez le WAV de test et voyez ce que TapeBytes vérifie avant la récupération et lorsqu’un bloc manque.

- [Combien de données tiennent sur une cassette C60 ou C90 ?](https://tapebytes.lucasciacca.com/fr/guide/capacite-de-stockage-cassette/) Estimez la capacité par face et comparez la place disponible en mono, en stéréo et avec deux copies.

- [Comment fonctionnent la FSK et la 4-FSK sur cassette](https://tapebytes.lucasciacca.com/fr/guide/modulation-fsk-4fsk/) Suivez une suite de bits et voyez comment quatre sons permettent de transmettre plus de données que deux.

- [Pourquoi la vitesse de la bande compte pour la récupération](https://tapebytes.lucasciacca.com/fr/guide/vitesse-bande-wow-flutter/) Voyez comment un petit écart de vitesse décale la lecture des sons et comment TapeBytes tente de la recaler.

- [Canaux de la cassette : données stéréo, référence et mono](https://tapebytes.lucasciacca.com/fr/guide/canaux-stereo-reference-mono/) Découvrez ce que chaque canal transporte et comment distinguer une pause prévue d’un problème de branchement.

- [Comment TapeBytes récupère et vérifie les données sur cassette](https://tapebytes.lucasciacca.com/fr/guide/copies-crc-reed-solomon/) Découvrez quand une copie aide, comment le fichier est vérifié et quand Reed–Solomon peut le réparer.

- [Qu’est-ce que Reed–Solomon et comment récupère-t-il les données perdues ?](https://tapebytes.lucasciacca.com/fr/guide/code-reed-solomon/) Découvrez la correction Reed–Solomon avec des schémas, des exemples réseaux, QR et cassette et des bibliothèques de référence.

- [Comment fonctionne le prototype C60 en DQPSK stéréo](https://tapebytes.lucasciacca.com/fr/guide/prototype-c60-dqpsk-stereo/) Découvrez pourquoi le prototype C60 estime 4,28 Mo et comment comparer cette capacité à ce que votre platine restitue.

## Votre premier aller-retour complet

- Dans Encoder, choisissez un petit fichier. Pour le premier essai, vous pouvez garder les réglages proposés.
- Générez le WAV. Vérifiez que vous pouvez récupérer le fichier avant de l’enregistrer sur cassette.
- Dans Studio, réglez le niveau. Appuyez sur REC sur la platine, lancez la lecture et laissez-la aller jusqu’au bout.
- Rembobinez la cassette. Dans Décoder, capturez le son de la platine ou ouvrez le WAV déjà capturé. Téléchargez le fichier après vérification.

### Comment l’audio transporte les fichiers

TapeBytes représente les fichiers par des sons et les enregistre dans un WAV. À la récupération, il lit les sons, rassemble les fragments et vérifie les fichiers.

Les données passent à gauche. Le son continu à droite aide à suivre la vitesse de la bande. Pour transmettre les données sur les deux canaux, désactivez le son de référence.

En Mono, utilisez une seule piste isolée. Avec une copie des données en stéréo, gardez les deux pistes. Avec deux copies, une piste complète peut suffire si tous ses blocs sont lisibles. Conservez les deux canaux pour utiliser le son de référence.

### Traitement local

Les fichiers et l’audio restent dans cet onglet. Aucun compte ni envoi de fichiers en ligne. Le site intègre Google Tag Manager. Les autorisations audio ne sont demandées que lorsque vous utilisez les commandes correspondantes. L’entrée audio nécessite un navigateur compatible et HTTPS ou localhost.

## Récupérer les fichiers quand la vitesse de la bande varie

La platine peut lire la bande un peu plus vite ou plus lentement. Un son continu à droite aide à suivre ces variations. En son absence, TapeBytes peut retrouver le rythme dans les sons qui portent les données.

### Limites pratiques

La platine peut atténuer les sons aigus ou perdre le signal sur une partie de la bande. Commencez par un enregistrement court et vérifiez le fichier récupéré avant d’utiliser une face entière.

### Vérifier les branchements

Gardez les canaux gauche et droit séparés. Alignez les fréquences d’échantillonnage d’entrée et de sortie et évitez de mélanger l’écoute directe à la lecture. Avec la Fast Track Pro, réglez Mix sur PB pendant l’enregistrement.

### Craquements ou référence absente ?

Si vous entendez des craquements, vérifiez les niveaux et les branchements. Puis réglez l’entrée et la sortie audio sur 48 kHz, soit 48 000 mesures du signal par seconde. Sur macOS, utilisez Configuration audio et MIDI. Coupez puis réactivez l’entrée dans TapeBytes et refaites une capture.

### Animations et accessibilité

Les animations suivent la progression réelle. Les indicateurs utilisent le signal audio. Le mouvement réduit désactive les animations décoratives ; les onglets masqués arrêtent les mises à jour visuelles.

L’introduction indique le site de récupération : tapebytes.lucasciacca.com. Incluez-la pour identifier l’enregistrement à l’avenir.

## Combien de données peut contenir une cassette ?

Une C60 offre 30 minutes par face et une C90, 45. Avec deux canaux de données à 2 400 bit/s chacun, TapeBytes estime environ 1,19 Mo par face de C90 avec une copie, ou 595 ko avec deux. Consultez le codage pour estimer la durée avec vos fichiers et réglages.

[Estimer la capacité dans Encoder](https://tapebytes.lucasciacca.com/fr/encode/)

## Quel matériel faut-il ?

Pour essayer sur bande, reliez à votre ordinateur une platine stéréo avec une entrée et une sortie de ligne. Une interface audio USB peut fournir ces prises. Vous pouvez essayer de générer et de lire le WAV sans cet équipement.

## Puis-je décoder n’importe quelle cassette ?

TapeBytes lit son propre format de données, y compris les anciennes versions prises en charge. Ce n’est pas un décodeur universel pour les cassettes Commodore, ZX Spectrum ou Kansas City Standard, ni un outil de numérisation musicale. Commencez par un petit fichier et vérifiez un cycle complet d’enregistrement et de récupération avec votre matériel.

## Le prototype C60 à plus grande capacité

Le prototype C60 utilise les deux canaux pour transmettre davantage de données. À 6 000 bit/s par canal, il estime environ 4,28 Mo de données préparées sur les deux faces. Un essai sur bande indique ce que votre platine permet de récupérer.

Ouvrez le prototype C60 dans le codage. Si vous téléchargez deux WAV, enregistrez le premier sur la face A et le second sur la face B. Dans le décodage, ouvrez les captures dans l’ordre de votre choix. TapeBytes vérifie le contenu quand il a tous les fragments nécessaires.

[Ouvrir le décodeur audio pour cassette](https://tapebytes.lucasciacca.com/fr/decode/)
[Consulter la documentation technique en anglais](https://github.com/Silverkron/tapebytes/blob/main/docs/README.md)
