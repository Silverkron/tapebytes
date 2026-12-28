<!-- Language: fr -->

Source: https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/

Comment récupérer des fichiers depuis un WAV de cassette — TapeBytes

Essayez le WAV de test et voyez ce que TapeBytes vérifie avant la récupération et lorsqu’un bloc manque.

[Guides techniques](https://tapebytes.lucasciacca.com/fr/guide/)

# Comment récupérer des fichiers depuis un WAV de cassette

Votre WAV ressemble à une série de bips. Voyons comment TapeBytes reconstitue le fichier et quoi vérifier si la lecture s’arrête avant la fin.

## Dans ce guide

- [Quel WAV ouvrir en premier ?](https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/#section-1)
- [Comment TapeBytes trouve-t-il le début des données ?](https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/#section-2)
- [Comment les sons redeviennent-ils des octets ?](https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/#section-3)
- [Que signifie 115 blocs sur 116 ?](https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/#section-4)
- [Quand puis-je télécharger le fichier ?](https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/#section-5)
- [Que vérifier s’il manque un bloc ?](https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/#section-6)

## Vérifier l’exemple

[Télécharger le texte original](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Télécharger le WAV de test](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## Quel WAV ouvrir en premier ?

Téléchargez le WAV de test. Dans Décoder, choisissez Mono et ouvrez-le depuis l’onglet Depuis un fichier. Vous devriez obtenir tapebytes-demo.txt, un fichier de 15 octets.

Pour tester la cassette, utilisez le WAV capturé pendant la lecture de la bande. Gardez les canaux gauche et droit séparés en stéréo. À droite, il peut y avoir des données ou un son de référence qui aide à suivre la vitesse.

## Comment TapeBytes trouve-t-il le début des données ?

Il cherche une courte suite de sons appelée préambule avant chaque bloc, c’est-à-dire chaque morceau numéroté. L’en-tête indique quel bloc arrive et comment lire les sons qui suivent.

TapeBytes recalcule une valeur de contrôle appelée CRC. Si elle diffère de la valeur enregistrée, il rejette la lecture. Les blocs déjà reconnus peuvent guider une nouvelle recherche quand un en-tête manque.

## Comment les sons redeviennent-ils des octets ?

Dans l’exemple, un son grave représente 0 et un aigu représente 1. TapeBytes identifie le son dans chaque intervalle et regroupe les bits par huit pour reconstituer les octets.

La bande peut allonger ou raccourcir les intervalles. TapeBytes suit un son de référence disponible ou essaie de recaler la lecture sur les sons des données. Il accepte le résultat si le bloc passe son contrôle.

## Que signifie 115 blocs sur 116 ?

Le compteur suit les morceaux distincts. Le bloc 7 occupe une seule place même si vous l’avez enregistré deux fois. Si une copie échoue, TapeBytes peut en utiliser une autre qui passe le contrôle.

À 115 sur 116, il manque encore un morceau. Relire une copie d’un bloc déjà valide laisse le compteur à 115.

![La première copie donne A et C. La seconde donne A et B. Le résultat contient A, B et C une seule fois chacun.](https://tapebytes.lucasciacca.com/guide-figures/missing-block-fr.webp)

Comptez les colonnes. La seconde copie apporte le bloc B qui manquait. Le bloc A, déjà valide, ne compte qu’une fois.

## Quand puis-je télécharger le fichier ?

Quand tous les blocs sont présents, TapeBytes reconstitue l’archive et la vérifie. Les noms et les tailles contenus dans l’archive permettent de séparer les fichiers.

TapeBytes calcule une empreinte de chaque fichier avec SHA-256 et la compare à celle enregistrée au départ. Si elles correspondent, le téléchargement est proposé. L’exemple contient « TapeBytes demo » et un retour à la ligne.

![Parcours depuis le son capturé jusqu’au repérage des blocs, au choix d’une copie valide et à la vérification du fichier.](https://tapebytes.lucasciacca.com/guide-figures/decode-audio-fr.webp)

Suivez les étapes depuis la capture. Le CRC vérifie un bloc. L’empreinte SHA-256 est vérifiée après la reconstitution du fichier.

## Que vérifier s’il manque un bloc ?

Essayez d’abord le WAV généré puis la capture de la cassette. Vérifiez que vous avez enregistré jusqu’au bout, gardé les canaux voulus séparés et évité un niveau qui écrase les crêtes.

Gardez les deux WAV pour les comparer. Si une autre capture perd encore les mêmes blocs, essayez un enregistrement court à un débit plus faible ou avec une copie supplémentaire. Comparez le compteur et vérifiez le fichier.

## Sources

- [Code TapeBytes de codage FSK et de gestion des blocs](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Recalage des sons FSK dans TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/fsk-timing.js)
- [Création du WAV et son de référence dans TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)
- [GNU Radio, synchronisation des symboles](https://wiki.gnuradio.org/index.php/Symbol_Sync)

## Guides associés

- [Comment TapeBytes transforme un fichier en audio pour cassette](https://tapebytes.lucasciacca.com/fr/guide/convertir-fichiers-en-audio/)
- [Ce que WAV et PCM stockent pour l’audio sur cassette](https://tapebytes.lucasciacca.com/fr/guide/format-wav-pcm/)
- [Pourquoi la vitesse de la bande compte pour la récupération](https://tapebytes.lucasciacca.com/fr/guide/vitesse-bande-wow-flutter/)
- [Comment TapeBytes récupère et vérifie les données sur cassette](https://tapebytes.lucasciacca.com/fr/guide/copies-crc-reed-solomon/)

[Ouvrir le décodeur audio pour cassette](https://tapebytes.lucasciacca.com/fr/decode/)
