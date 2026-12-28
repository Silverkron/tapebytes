<!-- Language: fr -->

Source: https://tapebytes.lucasciacca.com/fr/guide/canaux-stereo-reference-mono/

Canaux de la cassette : données stéréo, référence et mono — TapeBytes

Découvrez ce que chaque canal transporte et comment distinguer une pause prévue d’un problème de branchement.

[Guides techniques](https://tapebytes.lucasciacca.com/fr/guide/)

# Canaux de la cassette : données stéréo, référence et mono

Un canal silencieux peut être prévu dans le WAV ou signaler un problème de branchement. Voyons ce que TapeBytes envoie à gauche et à droite, puis comment comparer les deux cas.

## Dans ce guide

- [Que passe-t-il à gauche et à droite ?](https://tapebytes.lucasciacca.com/fr/guide/canaux-stereo-reference-mono/#section-1)
- [Comment vérifier que les deux canaux arrivent à la platine ?](https://tapebytes.lucasciacca.com/fr/guide/canaux-stereo-reference-mono/#section-2)
- [Où vont les deux copies ?](https://tapebytes.lucasciacca.com/fr/guide/canaux-stereo-reference-mono/#section-3)
- [Quand peut-on mieux occuper les deux canaux ?](https://tapebytes.lucasciacca.com/fr/guide/canaux-stereo-reference-mono/#section-4)
- [Comment savoir si le silence est un défaut ?](https://tapebytes.lucasciacca.com/fr/guide/canaux-stereo-reference-mono/#section-5)

## Que passe-t-il à gauche et à droite ?

En Mono, TapeBytes utilise un seul canal de données. En stéréo avec référence, les fichiers passent à gauche et un son continu à 3 000 Hz à droite aide à suivre la vitesse de la bande.

En données stéréo, les deux canaux transportent les fichiers. TapeBytes les découpe en blocs numérotés et peut transmettre deux blocs différents en même temps.

| Mode | Canal gauche | Canal droit | Quand le choisir |
| --- | --- | --- | --- |
| Stéréo avec référence | Données | Son continu à 3 000 Hz | Suivre les variations de vitesse |
| Données stéréo | Blocs de données | Autres blocs de l’archive | Utiliser les deux pistes pour les données |
| Mono | Un flux de données | Pas de flux sur ce canal | Utiliser un seul canal audio |

## Comment vérifier que les deux canaux arrivent à la platine ?

Pour enregistrer, reliez la sortie de ligne de l’ordinateur à l’entrée de la platine. Pour capturer, reliez la sortie de la platine à une entrée stéréo ou à deux entrées séparées. Une prise d’apparence stéréo peut fournir un mélange mono.

Comparez les deux pistes de la capture ou les deux indicateurs. L’écoute dans Décoder utilise le canal gauche. Pour essayer le droit seul, exportez-le d’abord en WAV mono.

![À l’enregistrement, la sortie de l’ordinateur va vers l’entrée de la platine. À la capture, la sortie de la platine va vers l’entrée de l’ordinateur. Les deux canaux restent séparés.](https://tapebytes.lucasciacca.com/guide-figures/stereo-connections-fr.webp)

Suivez la ligne de l’opération souhaitée. Le sens change entre enregistrement et capture. Les canaux gauche et droit restent distincts.

## Où vont les deux copies ?

Avec une copie, A et B peuvent être enregistrés ensemble sur des canaux différents. Si C reste seul à la fin, un canal demeure silencieux pendant son intervalle.

Avec deux copies en données stéréo, chaque bloc revient sur le canal opposé à un autre moment. Si le canal droit est réservé au son de référence, toutes les copies restent à gauche.

## Quand peut-on mieux occuper les deux canaux ?

Avec trois blocs finaux de durée proche et deux copies, TapeBytes peut faire trois paires. Le graphique nomme TVBLK004 l’ancien agencement et TVBLK005 l’agencement croisé. A₁ et A₂ sont deux copies du bloc A.

Dans l’exemple, la durée passe de 30,70 à 25,90 secondes. Si un bloc finit avant son partenaire, son canal peut rester silencieux jusqu’à la paire suivante.

| Intervalle | Gauche | Droite |
| --- | --- | --- |
| 1 | A₁ | B₁ |
| 2 | B₂ | C₁ |
| 3 | C₂ | A₂ |

![Deux répartitions stéréo des mêmes trois blocs. L’ancien agencement dure 30,70 secondes et l’agencement croisé 25,90 secondes.](https://tapebytes.lucasciacca.com/guide-figures/stereo-fr.webp)

Suivez une couleur sur les deux pistes pour retrouver les copies d’un bloc. Comparez les durées des deux schémas.

## Comment savoir si le silence est un défaut ?

Comparez le WAV d’origine à la capture. Une pause déjà présente dans l’original peut venir de la répartition des blocs. Si elle n’apparaît que dans la capture, vérifiez les branchements et les deux canaux fournis par l’interface.

Avant d’enregistrer toute une face, essayez de récupérer un petit fichier avec les mêmes branchements et le même mode.

## Sources

- [Manuel d’Audacity, enregistrement depuis une source USB](https://manual.audacityteam.org/man/recording_with_usb_turntables.html)
- [Code TapeBytes de codage FSK et de gestion des blocs](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Modes audio et capacité dans TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/docs/audio-modes.md)

## Guides associés

- [Pourquoi la vitesse de la bande compte pour la récupération](https://tapebytes.lucasciacca.com/fr/guide/vitesse-bande-wow-flutter/)
- [Combien de données tiennent sur une cassette C60 ou C90 ?](https://tapebytes.lucasciacca.com/fr/guide/capacite-de-stockage-cassette/)
- [Comment récupérer des fichiers depuis un WAV de cassette](https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/)
- [Comment TapeBytes récupère et vérifie les données sur cassette](https://tapebytes.lucasciacca.com/fr/guide/copies-crc-reed-solomon/)

[Estimer la capacité dans Encoder](https://tapebytes.lucasciacca.com/fr/encode/)
