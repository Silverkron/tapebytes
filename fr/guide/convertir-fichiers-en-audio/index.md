<!-- Language: fr -->

Source: https://tapebytes.lucasciacca.com/fr/guide/convertir-fichiers-en-audio/

Comment TapeBytes transforme un fichier en audio pour cassette — TapeBytes

Suivez un petit fichier texte jusqu’au WAV à enregistrer, puis essayez de récupérer son contenu d’origine.

[Guides techniques](https://tapebytes.lucasciacca.com/fr/guide/)

# Comment TapeBytes transforme un fichier en audio pour cassette

Vous partez d’un fichier texte et obtenez un WAV qui ressemble à une suite de bips. Sur cassette, ces sons portent les informations nécessaires pour retrouver le fichier. Vous pouvez faire l’essai sans platine.

## Dans ce guide

- [Que devient le fichier d’origine ?](https://tapebytes.lucasciacca.com/fr/guide/convertir-fichiers-en-audio/#section-1)
- [Pourquoi découper l’archive en blocs numérotés ?](https://tapebytes.lucasciacca.com/fr/guide/convertir-fichiers-en-audio/#section-2)
- [Comment les 0 et les 1 deviennent-ils des sons ?](https://tapebytes.lucasciacca.com/fr/guide/convertir-fichiers-en-audio/#section-3)
- [Que change une deuxième copie ?](https://tapebytes.lucasciacca.com/fr/guide/convertir-fichiers-en-audio/#section-4)
- [Pourquoi 15 octets donnent-ils quatre secondes de WAV ?](https://tapebytes.lucasciacca.com/fr/guide/convertir-fichiers-en-audio/#section-5)
- [Comment vérifier que le fichier revient ?](https://tapebytes.lucasciacca.com/fr/guide/convertir-fichiers-en-audio/#section-6)

## Vérifier l’exemple

[Télécharger le texte original](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Télécharger le WAV de test](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## Que devient le fichier d’origine ?

Le fichier tapebytes-demo.txt contient « TapeBytes demo » puis un retour à la ligne. Il fait 15 octets. Un octet regroupe huit bits, chacun valant 0 ou 1. Ici, chaque caractère, y compris l’espace et le retour à la ligne, occupe un octet.

Pour vous rendre le fichier, TapeBytes conserve son contenu, son nom et sa taille dans un paquet appelé archive. Cette archive fait 156 octets, dont 15 pour le texte d’origine.

## Pourquoi découper l’archive en blocs numérotés ?

Si une portion abîmée de la bande devient illisible, il faut savoir quel morceau manque. TapeBytes découpe l’archive en blocs numérotés de 1 024 octets au maximum. Un seul suffit pour l’exemple.

Une séquence de sons marque le début du bloc. L’en-tête indique ensuite son numéro et la façon de le lire. TapeBytes recalcule une valeur de contrôle appelée CRC32 à la lecture. Si les valeurs diffèrent, le bloc est écarté.

![Pour un bloc plein, la partie initiale dure 1,223 seconde et les 1 024 octets de données prennent 3,413 secondes.](https://tapebytes.lucasciacca.com/guide-figures/block-anatomy-fr.webp)

Le segment violet reste nécessaire avec un bloc court. Le bleu correspond à un bloc plein à 2 400 bit/s.

## Comment les 0 et les 1 deviennent-ils des sons ?

TapeBytes utilise 1 200 Hz pour le 0 et 2 400 Hz pour le 1. La suite 0, 1, 0 donne un son grave, un son aigu et un son grave. Chaque son occupe un court intervalle de lecture.

Ce changement de fréquence s’appelle la modulation par déplacement de fréquence (FSK). Les hertz indiquent la fréquence du son. Les 1 200 bits par seconde mesurent la vitesse d’envoi des données dans cette partie du signal.

![Trois intervalles égaux pour 0, 1, 0. Les deux intervalles aux extrémités ont un cycle et celui du milieu en a deux.](https://tapebytes.lucasciacca.com/guide-figures/binary-tones-fr.webp)

De gauche à droite, le son du milieu effectue deux cycles pendant que le grave en effectue un.

## Que change une deuxième copie ?

Le WAV de test utilise un seul canal audio, en mode Mono, et envoie le bloc une seule fois. Avec deux copies, TapeBytes peut récupérer la deuxième si la première est abîmée et que la deuxième passe le contrôle. Cette copie prend du temps sur la bande.

En mode données stéréo, TapeBytes peut envoyer des blocs différents à gauche et à droite en même temps. Les branchements et la platine doivent garder les canaux séparés.

## Pourquoi 15 octets donnent-ils quatre secondes de WAV ?

Un WAV enregistre les valeurs dont le lecteur a besoin pour reproduire le son. Chaque valeur décrit le niveau du signal à un instant donné. C’est un échantillon. TapeBytes en stocke 48 000 par seconde (48 kHz), sur 16 bits chacun. Cette représentation s’appelle PCM.

Le WAV contient tout le signal, du son initial de synchronisation à l’en-tête et aux sons des données. Pour l’enregistrer, faites jouer le WAV jusqu’au bout sur l’entrée de ligne de la platine.

![Le texte de 15 octets devient une archive de 156 octets, puis un bloc, des sons, des échantillons et un WAV mono d’environ quatre secondes.](https://tapebytes.lucasciacca.com/guide-figures/encode-audio-fr.webp)

Suivez les flèches depuis le texte original. Les premiers nombres sont des tailles en octets. La dernière case donne la durée de l’audio.

## Comment vérifier que le fichier revient ?

Téléchargez le WAV de test. Dans Décoder, choisissez Mono, ouvrez l’onglet Depuis un fichier et sélectionnez le WAV. TapeBytes lit les sons, reconstitue l’archive et vérifie le fichier avant de proposer le téléchargement.

Le résultat doit s’appeler tapebytes-demo.txt et contenir « TapeBytes demo » suivi d’un retour à la ligne. Pour vérifier aussi la platine, enregistrez le WAV sur bande, capturez la lecture de la cassette et répétez l’essai avec cette capture.

## Sources

- [Code TapeBytes de codage FSK et de gestion des blocs](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Création du WAV et son de référence dans TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)
- [Microchip TB3350, modulation et démodulation FSK](https://ww1.microchip.com/downloads/aemDocuments/documents/MCU08/ApplicationNotes/ApplicationNotes/TB3350-Freq-shitKeyModDemodulation-TCPeriph-AVR-EB-DS90003350.pdf)

## Guides associés

- [Ce que WAV et PCM stockent pour l’audio sur cassette](https://tapebytes.lucasciacca.com/fr/guide/format-wav-pcm/)
- [Comment fonctionnent la FSK et la 4-FSK sur cassette](https://tapebytes.lucasciacca.com/fr/guide/modulation-fsk-4fsk/)
- [Combien de données tiennent sur une cassette C60 ou C90 ?](https://tapebytes.lucasciacca.com/fr/guide/capacite-de-stockage-cassette/)
- [Comment récupérer des fichiers depuis un WAV de cassette](https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/)

[Estimer la capacité dans Encoder](https://tapebytes.lucasciacca.com/fr/encode/)
