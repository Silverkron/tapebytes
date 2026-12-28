<!-- Language: fr -->

Source: https://tapebytes.lucasciacca.com/fr/guide/copies-crc-reed-solomon/

Comment TapeBytes récupère et vérifie les données sur cassette — TapeBytes

Découvrez quand une copie aide, comment le fichier est vérifié et quand Reed–Solomon peut le réparer.

[Guides techniques](https://tapebytes.lucasciacca.com/fr/guide/)

# Comment TapeBytes récupère et vérifie les données sur cassette

Vous avez enregistré deux copies et le compteur affiche 115 sur 116. Il s’agit du nombre de morceaux distincts. Voyons comment TapeBytes reconnaît un bloc valide et quand il peut combler une perte.

## Dans ce guide

- [Que compte TapeBytes pendant la récupération ?](https://tapebytes.lucasciacca.com/fr/guide/copies-crc-reed-solomon/#section-1)
- [Comment vérifie-t-il une copie ?](https://tapebytes.lucasciacca.com/fr/guide/copies-crc-reed-solomon/#section-2)
- [Comment le fichier entier est-il vérifié ?](https://tapebytes.lucasciacca.com/fr/guide/copies-crc-reed-solomon/#section-3)
- [Quand une deuxième copie aide-t-elle ?](https://tapebytes.lucasciacca.com/fr/guide/copies-crc-reed-solomon/#section-4)
- [Comment le prototype répare-t-il un bloc absent ?](https://tapebytes.lucasciacca.com/fr/guide/copies-crc-reed-solomon/#section-5)
- [Comment mesurer le résultat sur ma platine ?](https://tapebytes.lucasciacca.com/fr/guide/copies-crc-reed-solomon/#section-6)

## Que compte TapeBytes pendant la récupération ?

L’archive est découpée en blocs numérotés. Le compteur avance quand TapeBytes trouve un bloc valable pour une position encore vide. Deux copies du même bloc remplissent une seule place.

À 115 sur 116, il faut encore une copie lisible du bloc manquant ou assez d’informations pour le reconstituer si le format le permet.

![La première copie donne A et C. La seconde donne A et B. Le résultat contient A, B et C une seule fois chacun.](https://tapebytes.lucasciacca.com/guide-figures/missing-block-fr.webp)

Comptez les colonnes. La seconde copie apporte le bloc B qui manquait. Le bloc A, déjà valide, ne compte qu’une fois.

## Comment vérifie-t-il une copie ?

À l’encodage, TapeBytes calcule une valeur de contrôle pour chaque bloc avec la méthode CRC32. Il recommence le calcul à la lecture.

Si les valeurs diffèrent, le bloc est écarté. En FSK standard, une autre copie du bloc peut le remplacer lorsqu’elle passe le contrôle.

## Comment le fichier entier est-il vérifié ?

Une fois les blocs rassemblés, TapeBytes vérifie l’archive et calcule une empreinte de chaque fichier avec SHA-256. Cette empreinte doit correspondre à celle enregistrée pendant l’encodage.

Les fichiers qui passent le contrôle peuvent être téléchargés. Avec l’original, vous pouvez aussi comparer les deux fichiers octet par octet.

## Quand une deuxième copie aide-t-elle ?

En FSK standard, TapeBytes réenregistre les mêmes blocs. Si un défaut touche le bloc A de la première copie, l’application peut prendre celui retrouvé plus loin si son contrôle réussit.

En données stéréo, les copies d’un bloc passent sur des canaux différents à des moments différents. La copie supplémentaire prend de la bande et donne une autre chance de lire le bloc.

## Comment le prototype répare-t-il un bloc absent ?

Le prototype DQPSK ajoute des blocs calculés avec Reed–Solomon. Ils contiennent des valeurs dérivées des données du groupe, appelées données de parité.

Un groupe complet contient 64 blocs de données et huit de réparation. Dans le schéma, 60 blocs de données arrivent avec les huit blocs de réparation. On peut reconstituer les quatre qui manquent. La limite s’applique groupe par groupe.

| Blocs de données manquants | Blocs de réparation valides | Résultat dans le groupe |
| --- | --- | --- |
| 0 | De 0 à 8 | Les blocs d’origine suffisent |
| 5 | 5 ou plus | Les cinq blocs peuvent être reconstruits |
| 5 | 4 | Il manque un bloc de réparation valide |
| 9 | 8 | La perte dépasse la marge de réparation |

![La FSK choisit une copie valide. Dans l’exemple DQPSK, Reed–Solomon reconstruit quatre blocs grâce aux données de réparation.](https://tapebytes.lucasciacca.com/guide-figures/redundancy-fr.webp)

En haut, TapeBytes lit la seconde copie du bloc A. En bas, il reconstitue quatre blocs avec les données de réparation disponibles.

## Comment mesurer le résultat sur ma platine ?

Enregistrez le même petit fichier avec une puis deux copies, avec le même profil et les mêmes câbles. Comparez les durées, le nombre de blocs distincts et le résultat de la vérification finale.

Pour le prototype, faites un enregistrement séparé de son propre WAV. Ses blocs de réparation changent la façon dont il gère une perte de signal.

## Sources

- [NIST FIPS 180-4, fonction SHA-256](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)
- [IETF RFC 5510, correction Reed–Solomon](https://datatracker.ietf.org/doc/html/rfc5510)
- [Code TapeBytes de codage FSK et de gestion des blocs](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Capacité et réparation du prototype C60 dans TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)

## Guides associés

- [Qu’est-ce que Reed–Solomon et comment récupère-t-il les données perdues ?](https://tapebytes.lucasciacca.com/fr/guide/code-reed-solomon/)
- [Comment récupérer des fichiers depuis un WAV de cassette](https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/)
- [Canaux de la cassette : données stéréo, référence et mono](https://tapebytes.lucasciacca.com/fr/guide/canaux-stereo-reference-mono/)
- [Pourquoi la vitesse de la bande compte pour la récupération](https://tapebytes.lucasciacca.com/fr/guide/vitesse-bande-wow-flutter/)
- [Comment fonctionne le prototype C60 en DQPSK stéréo](https://tapebytes.lucasciacca.com/fr/guide/prototype-c60-dqpsk-stereo/)

[Estimer la capacité dans Encoder](https://tapebytes.lucasciacca.com/fr/encode/)
