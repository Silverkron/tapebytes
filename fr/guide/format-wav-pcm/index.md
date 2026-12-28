<!-- Language: fr -->

Source: https://tapebytes.lucasciacca.com/fr/guide/format-wav-pcm/

Ce que WAV et PCM stockent pour l’audio sur cassette — TapeBytes

Découvrez ce que signifient 48 kHz et 16 bits et pourquoi le WAV de test pèse plus que le texte qu’il transporte.

[Guides techniques](https://tapebytes.lucasciacca.com/fr/guide/)

# Ce que WAV et PCM stockent pour l’audio sur cassette

Le WAV de test dure environ quatre secondes et fait près de 385 ko. TapeBytes en récupère un texte de 15 octets. Pour comprendre cet écart, regardons ce que le WAV stocke.

## Dans ce guide

- [Que contient un WAV ?](https://tapebytes.lucasciacca.com/fr/guide/format-wav-pcm/#section-1)
- [Que signifient 48 kHz et 16 bits ?](https://tapebytes.lucasciacca.com/fr/guide/format-wav-pcm/#section-2)
- [Comment le lecteur trouve-t-il le début du son ?](https://tapebytes.lucasciacca.com/fr/guide/format-wav-pcm/#section-3)
- [Pourquoi le WAV est-il bien plus gros que le texte ?](https://tapebytes.lucasciacca.com/fr/guide/format-wav-pcm/#section-4)
- [Comment enregistrer un WAV capturé sur bande ?](https://tapebytes.lucasciacca.com/fr/guide/format-wav-pcm/#section-5)

## Vérifier l’exemple

[Télécharger le texte original](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Télécharger le WAV de test](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## Que contient un WAV ?

Le WAV contient les nombres qui permettent de restituer un son. Chaque nombre indique le niveau du signal à un instant et s’appelle un échantillon. L’en-tête explique comment lire ces valeurs.

TapeBytes génère les sons à partir des données et stocke directement leurs échantillons. Cette représentation s’appelle PCM. Un lecteur restitue le son et TapeBytes interprète aussi la suite de sons pour retrouver le texte.

## Que signifient 48 kHz et 16 bits ?

À 48 kHz, TapeBytes enregistre 48 000 échantillons par seconde sur chaque canal. Un cycle d’un son à 1 200 Hz occupe 40 échantillons. Un cycle à 2 400 Hz en occupe 20.

Un échantillon de 16 bits prend deux octets. En mono, une seule valeur est enregistrée à chaque instant. En stéréo, les valeurs gauche puis droite prennent quatre octets. Le graphique agrandit les premiers échantillons d’un son de l’exemple.

![Graphique des 24 premiers échantillons d’un son du WAV de test.](https://tapebytes.lucasciacca.com/guide-figures/wav-pcm-fr.webp)

Chaque point est une valeur enregistrée dans le WAV. Suivez la ligne pour voir l’évolution du niveau entre deux échantillons.

## Comment le lecteur trouve-t-il le début du son ?

Le format organise les informations en sections avec un nom et une taille. Le WAV de test commence par RIFF. La section fmt décrit les échantillons et la section data les contient.

Dans cet exemple, les échantillons commencent après 44 octets. Un autre WAV peut ajouter des sections. Le lecteur suit les tailles déclarées pour parvenir à data.

![Dans le WAV de test, RIFF commence à l’octet 0, fmt à l’octet 12, data à l’octet 36 et les échantillons à l’octet 44.](https://tapebytes.lucasciacca.com/guide-figures/wav-header-fr.webp)

Le lecteur trouve les caractéristiques du son avant les valeurs. L’octet 44 est le premier des 385 280 octets d’échantillons.

## Pourquoi le WAV est-il bien plus gros que le texte ?

Multipliez 48 000 instants par seconde par deux octets en mono ou quatre en stéréo. Vous obtenez 96 000 ou 192 000 octets par seconde. Le WAV consacre aussi de la place aux sons de départ et de contrôle.

L’exemple mono contient 192 640 échantillons. À deux octets chacun, plus 44 octets au début, le WAV fait 385 324 octets. Le texte de 15 octets est reconstruit en interprétant les sons.

| PCM à 48 kHz sur 16 bits | Octets par instant | Octets audio par seconde |
| --- | --- | --- |
| Mono | 2 | 96 000 |
| Stereo | 4 | 192 000 |

## Comment enregistrer un WAV capturé sur bande ?

Exportez la capture en WAV PCM. Gardez les deux canaux stéréo séparés. Une compression audio avec perte ou une réduction de bruit peut modifier les sons que TapeBytes cherche à lire.

Si l’interface a capturé à 44 100 échantillons par seconde, conservez cette fréquence dans le fichier. TapeBytes peut adapter les échantillons. Écrire simplement 48 000 dans l’en-tête accélérerait le son.

## Sources

- [Microsoft, référence RIFF et WAVE](https://learn.microsoft.com/en-us/windows/win32/xaudio2/resource-interchange-file-format--riff-)
- [Microsoft, champs de WAVEFORMATEX](https://learn.microsoft.com/en-us/windows/win32/wmdm/-waveformatex)
- [Bibliothèque du Congrès, format WAVE avec PCM linéaire](https://www.loc.gov/preservation/digital/formats/fdd/fdd000002.shtml)
- [Création du WAV et son de référence dans TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)

## Guides associés

- [Comment TapeBytes transforme un fichier en audio pour cassette](https://tapebytes.lucasciacca.com/fr/guide/convertir-fichiers-en-audio/)
- [Comment récupérer des fichiers depuis un WAV de cassette](https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/)
- [Comment fonctionnent la FSK et la 4-FSK sur cassette](https://tapebytes.lucasciacca.com/fr/guide/modulation-fsk-4fsk/)
- [Canaux de la cassette : données stéréo, référence et mono](https://tapebytes.lucasciacca.com/fr/guide/canaux-stereo-reference-mono/)

[Estimer la capacité dans Encoder](https://tapebytes.lucasciacca.com/fr/encode/)
