<!-- Language: fr -->

Source: https://tapebytes.lucasciacca.com/fr/guide/code-reed-solomon/

Qu’est-ce que Reed–Solomon et comment récupère-t-il les données perdues ? — TapeBytes

Découvrez la correction Reed–Solomon avec des schémas, des exemples réseaux, QR et cassette et des bibliothèques de référence.

[Guides techniques](https://tapebytes.lucasciacca.com/fr/guide/)

# Qu’est-ce que Reed–Solomon et comment récupère-t-il les données perdues ?

Le 24 janvier 1986, Voyager 2 survola Uranus. Lorsque le signal radio atteignit les antennes sur Terre, près de deux heures et 45 minutes s’étaient écoulées depuis son émission. Ce signal faible transportait les images de la planète, nombre après nombre. Si une partie des données était arrivée altérée, demander un renvoi et recevoir la réponse aurait exigé cinq heures et demie de trajet radio supplémentaire. L’équipe de la mission avait prévu un moyen de réparer les données au sol. Il s’appelait Reed–Solomon.

## Dans ce guide

- [Comment récupérer un message sans demander son renvoi ?](https://tapebytes.lucasciacca.com/fr/guide/code-reed-solomon/#section-1)
- [Comment retrouver les valeurs sans leurs copies ?](https://tapebytes.lucasciacca.com/fr/guide/code-reed-solomon/#section-2)
- [Quelle différence entre une valeur manquante et une valeur fausse ?](https://tapebytes.lucasciacca.com/fr/guide/code-reed-solomon/#section-3)
- [Que font le contrôle et le code de réparation ?](https://tapebytes.lucasciacca.com/fr/guide/code-reed-solomon/#section-4)
- [Où l’utilise-t-on et combien coûte la protection ?](https://tapebytes.lucasciacca.com/fr/guide/code-reed-solomon/#section-5)
- [Comment ce principe s’applique-t-il à une cassette TapeBytes ?](https://tapebytes.lucasciacca.com/fr/guide/code-reed-solomon/#section-6)
- [Quelle bibliothèque choisir pour votre projet ?](https://tapebytes.lucasciacca.com/fr/guide/code-reed-solomon/#section-7)

## Comment récupérer un message sans demander son renvoi ?

Le problème datait d’avant Voyager. Dans les années 1950, Irving Reed et Gustave Solomon travaillaient au Lincoln Laboratory sur la transmission de données radar par des liaisons perturbées. On pouvait répéter le même message et retenir à chaque position la valeur reçue le plus souvent. Chaque répétition occupait la liaison, et la valeur majoritaire pouvait rester fausse. En 1960, les deux chercheurs publièrent une autre idée : calculer des informations à partir des données d’origine et les joindre au message pour permettre sa réparation à l’arrivée.

Pour voir le principe, imaginez que vous envoyez la luminosité de deux points d’une image. Le premier vaut 1, le deuxième 3. Avant de les transmettre, vous ajoutez un troisième nombre, leur somme : 4. La première valeur et la somme arrivent. La deuxième manque, mais le destinataire calcule 4 − 1 et retrouve 3 avec les informations déjà reçues.

Retirez maintenant les deux valeurs d’origine. Il reste 4, qui peut venir de 1 + 3 ou de 2 + 2. Pour choisir la bonne réponse, il faut un deuxième indice qui renseigne autrement sur les mêmes données. Ces valeurs supplémentaires calculées avant l’envoi s’appellent des valeurs de parité. Dans l’exemple suivant, deux valeurs de parité permettent de retrouver les deux originales.

![La première réception prend deux heures et 45 minutes. Lors d’un renvoi hypothétique, la demande et le nouveau signal prennent encore cinq heures et demie.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-resend-fr.webp)

Comparez le premier trajet et les deux trajets supplémentaires. Si la Terre a déjà reçu assez de données de réparation, elle peut reconstruire ce qui manque sans attendre la réponse.

## Comment retrouver les valeurs sans leurs copies ?

Sur un graphique, placez l’indice en abscisse et la valeur en ordonnée. Les données originales donnent les points (0, 1) et (1, 3). Tracez la droite qui passe par eux et prolongez-la aux positions 2 et 3. Vous obtenez les valeurs de réparation 5 et 7.

Supposons que seuls (2, 5) et (3, 7) arrivent. Tracez la droite qui passe par eux et lisez la hauteur aux positions 0 et 1. Vous retrouvez 1 et 3. La relation entre les points a conservé l’information malgré la perte des deux originaux.

Le dessin utilise une droite ordinaire pour montrer le principe. Dans Reed–Solomon, les calculs se font dans un corps fini, un ensemble limité de valeurs muni de règles arithmétiques précises. L’idée s’étend à plus de points avec des polynômes, des formules qui peuvent décrire des courbes et des droites.

![Le premier graphique montre les valeurs originales 1 et 3 qui donnent les valeurs de réparation 5 et 7. Le second retrouve la droite et les originaux à partir de 5 et 7.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-fr.webp)

Lisez la hauteur de la droite aux positions 0 et 1 sur le graphique de droite. Les deux points de réparation suffisent pour retrouver les valeurs 1 et 3.

## Quelle différence entre une valeur manquante et une valeur fausse ?

Si le destinataire connaît la position illisible, on parle d’effacement. S’il reçoit 6 à la place de 3 sans que cela se remarque, c’est une erreur de position inconnue. Le décodeur doit trouver l’emplacement et la valeur correcte.

Avec deux valeurs de parité, un décodeur prenant en charge les deux cas peut corriger deux effacements ou une erreur de position inconnue. Dans un groupe, chaque erreur de position inconnue consomme deux unités de redondance et chaque effacement une seule. Certaines bibliothèques exigent qu’on leur signale les positions absentes.

![La suite envoyée est 1, 3, 5, 7. Une ligne montre deux places vides. Une autre montre un 6 à la place du 3, mis en évidence pour le lecteur.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-loss-fr.webp)

La parité couvre ici deux valeurs. Dans la ligne des effacements, les positions manquantes sont connues. Dans la dernière ligne, la couleur vous indique le 6 erroné. Le destinataire doit le découvrir.

## Que font le contrôle et le code de réparation ?

Un système peut joindre à chaque morceau une valeur de contrôle, comme un CRC. Le destinataire la recalcule à partir des données reçues. Si elle diffère et que l’indice est connu, il peut écarter le morceau et traiter cette position comme un effacement.

La parité fournit de quoi reconstituer le contenu. Ajouter cette information avant l’envoi est un exemple de correction d’erreurs directe, ou forward error correction (FEC). Si assez de morceaux valides arrivent, le destinataire peut compléter le groupe sans attendre une retransmission.

## Où l’utilise-t-on et combien coûte la protection ?

Lorsqu’un réseau transmet un flux à plusieurs destinataires, la parité peut compenser des paquets perdus. Dans le stockage distribué, elle peut remplacer des morceaux stockés sur un disque indisponible. Dans un QR code, elle aide à corriger des données mal lues.

La protection prend de la place, de la bande passante ou du temps. Quatre morceaux de données et deux de réparation en font six à stocker ou à envoyer, soit 50 % de plus. Dans un long flux, la marge s’applique à chaque groupe. Des pertes dans plusieurs groupes se comptent séparément.

## Comment ce principe s’applique-t-il à une cassette TapeBytes ?

Le prototype C60 en mode DQPSK découpe les données en groupes de 64 blocs au maximum et ajoute huit blocs de réparation par groupe. Dans un groupe plein, 60 blocs de données valides et au moins quatre blocs de réparation valides suffisent à reconstruire les quatre manquants.

S’il manque neuf blocs de données, les huit blocs de réparation ne suffisent plus. Dans un groupe plein, ces huit blocs ajoutent 12,5 % au nombre de blocs de données. Les sons de synchronisation prennent du temps en plus. La FSK standard de TapeBytes récupère les blocs lisibles depuis leurs copies enregistrées.

## Quelle bibliothèque choisir pour votre projet ?

Partez du côté réception. Si le format ou une vérification séparée indique les morceaux à écarter, cherchez une bibliothèque pour les effacements. Si des valeurs altérées peuvent passer pour normales, choisissez un décodeur qui corrige aussi des erreurs de position inconnue.

Les liens mènent aux projets ou à la documentation des responsables. Avant de combiner deux bibliothèques, vérifiez les paramètres du code, l’ordre des données et de la parité et la représentation des morceaux.

| Langage ou environnement | Projet | Fonctions disponibles |
| --- | --- | --- |
| Java | [Backblaze JavaReedSolomon](https://github.com/Backblaze/JavaReedSolomon) | decodeMissing reconstruit les morceaux signalés comme manquants. |
| JavaScript / TypeScript | [reed-solomon-erasure.wasm](https://github.com/autonomys/reed-solomon-erasure.wasm) | Récupération des effacements via WebAssembly, dans Node.js et les navigateurs. |
| Python | [reedsolo](https://pypi.org/project/reedsolo/) | Corrige les erreurs et les effacements. Utile pour comparer les deux cas. |
| Rust | [reed-solomon-erasure](https://docs.rs/reed-solomon-erasure/latest/reed_solomon_erasure/) | Génère la parité et reconstruit les morceaux manquants. |
| Go | [klauspost/reedsolomon](https://github.com/klauspost/reedsolomon) | Reconstruct reconstitue les morceaux signalés comme manquants. |
| Deno | [ZXing · @zxing/library](https://github.com/zxing-js/library/blob/master/src/index.ts#L550-L557) | Correction de symboles avec les paramètres QR. Testée dans Deno avec l’import par défaut de npm:@zxing/library@0.23.0. |
| PHP | [chillerlan/php-qrcode](https://github.com/chillerlan/php-qrcode) | Exemple de codage et de correction Reed–Solomon dans le format QR. |

## Sources

- [MIT Lincoln Laboratory, le problème à l’origine de Reed–Solomon](https://www.ll.mit.edu/impact/empowering-digital-communications)
- [Reed et Solomon, article original de 1960](https://epubs.siam.org/doi/10.1137/0108018)
- [NASA, Reed–Solomon durant le survol d’Uranus](https://ntrs.nasa.gov/citations/19860056298)
- [NASA, durée du trajet radio durant le survol](https://ntrs.nasa.gov/api/citations/19910073731/downloads/19910073731.pdf#page=124)
- [Carnegie Mellon, introduction aux codes Reed–Solomon](https://www.cs.cmu.edu/~guyb/realworld/reedsolomon/reed_solomon_codes.html)
- [RFC 5510, systèmes de correction directe](https://www.rfc-editor.org/rfc/rfc5510.html)
- [Implémentation Reed–Solomon du prototype TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [Deno, importer des modules de npm](https://docs.deno.com/examples/npm/)
- [Backblaze JavaReedSolomon](https://github.com/Backblaze/JavaReedSolomon)
- [reed-solomon-erasure.wasm](https://github.com/autonomys/reed-solomon-erasure.wasm)
- [reedsolo](https://pypi.org/project/reedsolo/)
- [reed-solomon-erasure](https://docs.rs/reed-solomon-erasure/latest/reed_solomon_erasure/)
- [klauspost/reedsolomon](https://github.com/klauspost/reedsolomon)
- [ZXing · @zxing/library](https://github.com/zxing-js/library/blob/master/src/index.ts#L550-L557)
- [chillerlan/php-qrcode](https://github.com/chillerlan/php-qrcode)

## Guides associés

- [Comment TapeBytes récupère et vérifie les données sur cassette](https://tapebytes.lucasciacca.com/fr/guide/copies-crc-reed-solomon/)
- [Comment fonctionne le prototype C60 en DQPSK stéréo](https://tapebytes.lucasciacca.com/fr/guide/prototype-c60-dqpsk-stereo/)
- [Comment récupérer des fichiers depuis un WAV de cassette](https://tapebytes.lucasciacca.com/fr/guide/decoder-wav-cassette/)

[Estimer la capacité dans Encoder](https://tapebytes.lucasciacca.com/fr/encode/)
