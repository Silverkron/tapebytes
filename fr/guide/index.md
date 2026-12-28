<!-- Language: fr -->

Source: https://tapebytes.lucasciacca.com/fr/guide/

Données sur cassette : guide et capacité — TapeBytes

Apprenez à enregistrer et récupérer des fichiers sur cassette, à estimer la capacité des C60 et C90 et à choisir entre FSK et DQPSK stéréo expérimental.

MANUEL / AVANT D’ENREGISTRER

# Comment stocker des données sur cassette audio

[Lire les guides techniques en anglais](https://tapebytes.lucasciacca.com/guide/)

## Votre premier aller-retour complet

- Dans Encodage, choisissez fichiers, modulation et redondance. La référence droite est activée par défaut.
- Générez le WAV stéréo : données à gauche, référence 3 kHz à droite. L’introduction parlée est facultative.
- Dans Studio, utilisez le WAV généré ou ouvrez un WAV existant. Réglez le niveau, appuyez sur REC sur la platine et lancez le compte à rebours.
- Dans Décodage, capturez les deux canaux ou ouvrez le WAV enregistré. Choisissez le mode de canal adapté, puis téléchargez les fichiers vérifiés.

### Formats d’enregistrement FSK et 4-FSK

TapeBytes lit TVFSK001/002 et TVBLK003–005. Le mode données stéréo utilise les deux canaux. TVBLK005 croise les dernières copies lorsque cela raccourcit l’enregistrement. Chaque archive et chaque fichier récupérés sont vérifiés.

Référence activée : données à gauche, référence à 3 kHz à droite. Désactivez-la pour utiliser les deux canaux pour les données. Avec deux copies, les blocs changent de canal à des moments différents ; la capacité est proche de celle d’un canal de données.

Entrée mono : connectez un canal isolé, jamais la somme G + D. Les données stéréo ×1 nécessitent les deux canaux ; avec ×2 chaque canal complet contient tous les blocs. La correction par référence nécessite la stéréo. Le canal gauche peut être lu sans correction. Le nouveau mode de données stéréo doit encore être testé sur la platine.

### Traitement local

Les fichiers et l’audio restent dans cet onglet. Aucun compte ni envoi de fichiers en ligne. Le site intègre Google Tag Manager. Les autorisations audio ne sont demandées que lorsque vous utilisez les commandes correspondantes. L’entrée audio nécessite un navigateur compatible et HTTPS ou localhost.

## Récupérer les fichiers quand la vitesse de la bande varie

La référence séparée à 3 kHz permet de suivre la vitesse de la bande. Sans elle, le décodeur FSK peut relire les blocs avec un suivi temporel adaptatif, essayer des phases de départ proches et rechercher les en-têtes manquants.

### Limites pratiques

Les débits élevés demandent un signal plus propre. L’écrêtage et les pertes de signal peuvent endommager toutes les copies d’un bloc. Vérifiez une prise réalisée sur votre platine avant de vous y fier.

### Vérifier les branchements

Gardez les canaux gauche et droit séparés. Alignez les fréquences d’échantillonnage d’entrée et de sortie et évitez de mélanger l’écoute directe à la lecture. Avec la Fast Track Pro, réglez Mix sur PB pendant l’enregistrement.

### Craquements ou référence absente ?

Les crépitements peuvent venir de la fréquence d’échantillonnage réglée sur l’interface audio, notamment si l’entrée, la sortie et le moteur audio du navigateur ne sont pas alignés. Sur macOS, ouvrez Configuration audio et MIDI, sélectionnez l’interface et réglez l’entrée et la sortie sur 48 000 Hz (48 kHz), la fréquence utilisée par TapeBytes pour les WAV. Désactivez puis réactivez l’entrée dans TapeBytes pour recréer la connexion audio. Ce réglage est distinct de la fréquence du signal de référence (3 kHz). Si le problème persiste, vérifiez les niveaux, les branchements et les pilotes, puis comparez avec une capture réalisée dans Audacity. La référence ne peut pas restaurer les échantillons audio manquants.

### Animations et accessibilité

Les animations suivent la progression réelle. Les indicateurs utilisent le signal audio. Le mouvement réduit désactive les animations décoratives ; les onglets masqués arrêtent les mises à jour visuelles.

L’introduction indique le site de récupération : tapebytes.lucasciacca.com. Incluez-la pour identifier l’enregistrement à l’avenir.

## Combien de données peut contenir une cassette ?

Une C60 dure 30 minutes par face et une C90 dure 45 minutes. En 4-FSK à 2 400 bit/s par canal avec les deux canaux réservés aux données, une C90 offre environ 1,19 Mo par face avec une copie ou 595 ko avec deux. Les métadonnées et l’introduction parlée réduisent cet espace. Consultez l’estimation dans Encodage.

[Estimer la capacité dans Encoder](https://tapebytes.lucasciacca.com/fr/encode/)

## Quel matériel faut-il ?

Un magnétophone stéréo avec entrée et sortie ligne, des câbles adaptés et un ordinateur avec entrée et sortie audio stéréo. Une interface audio USB peut fournir ces connexions. Pour vérifier le logiciel, générez un WAV et vérifiez-le dans Décoder avant d’enregistrer une cassette.

## Puis-je décoder n’importe quelle cassette ?

TapeBytes lit son propre format de données, y compris les anciennes versions prises en charge. Ce n’est pas un décodeur universel pour les cassettes Commodore, ZX Spectrum ou Kansas City Standard, ni un outil de numérisation musicale. Commencez par un petit fichier et vérifiez un cycle complet d’enregistrement et de récupération avec votre matériel.

## DQPSK stéréo expérimental pour C60

Le DQPSK propose 4 800 ou 6 000 bit/s par canal. À 6 000 bit/s, le calcul logiciel estime environ 4,28 Mo de données empaquetées sur les deux faces d’une C60 nominale. Le mode utilise des pilotes de synchronisation et la correction Reed–Solomon. Vérifiez la capacité et la récupération sur votre platine.

Dans Encodage, ouvrez le prototype C60 et préparez les fichiers. Enregistrez chaque WAV sur sa face et importez les captures dans Décodage dans n’importe quel ordre. Les fichiers sont disponibles après vérification de l’archive complète.

[Ouvrir le décodeur audio pour cassette](https://tapebytes.lucasciacca.com/fr/decode/)
[Consulter la documentation technique en anglais](https://github.com/Silverkron/tapebytes/blob/main/docs/README.md)
