# TapeBytes — stocker des fichiers numériques sur cassette audio

[English](../../README.md) · [Italiano](../it/README.md) · [Español](../es/README.md) · [Deutsch](../de/README.md) · **Français**

**Transformez de petits fichiers en audio, enregistrez-les sur cassette et récupérez-les dans votre navigateur.** TapeBytes est une application gratuite pour les passionnés de rétro-informatique et d'expérimentation avec les données sur bande. La modulation FSK/4-FSK produit un WAV ; CRC32 et SHA-256 vérifient les fichiers récupérés avant leur téléchargement.

[Ouvrir TapeBytes en français](https://tapebytes.lucasciacca.com/fr/) · [Guides techniques illustrés](https://tapebytes.lucasciacca.com/fr/guide/#technical-guide-index) · [Guide pratique et dépannage](guide.md) · [Référence technique en anglais](../README.md)

![Cassette animée TapeBytes aux accents violets et indicateurs bleus](../assets/cassette-preview.gif)

*Animation décorative de l'interface, pas une capture réelle de cassette. [Image fixe](../assets/cassette-preview.jpg).*

## Essayer sans magnétophone

Dans Encoder, choisissez le petit fichier d'exemple. Gardez Stereo et Signal de référence activés ; vous pouvez désactiver l'introduction parlée. Générez le WAV puis, dans Décoder, choisissez la source fichier et vérifiez le WAV généré. Téléchargez le fichier après validation. Ce test vérifie le logiciel, pas l'enregistrement physique.

## Modes audio

| Mode | Gauche | Droite |
| --- | --- | --- |
| Stéréo avec référence, par défaut | Données | Tonalité de 3 kHz pour corriger la vitesse |
| Stéréo sans référence | Blocs de données | Autres blocs de données |
| Mono | Données | Inutilisée |

FSK propose 300/600/1 200 bit/s, et 4-FSK 1 200/2 400 bit/s, avec 1/2/3/5 copies. Avec deux copies stéréo, les blocs sont répétés plus tard sur le canal opposé. Ne mélangez pas les deux canaux pour obtenir du mono.

Une C60 dure 30 minutes par face et une C90 dure 45 minutes. En 4-FSK à 2 400 bit/s par canal avec les données sur les deux canaux, une C90 offre environ **1,19 Mo par face avec une copie** ou **595 ko avec deux**, avant les métadonnées et l’introduction parlée. Consultez l’estimation dans Encodage.

Pour les nouveaux WAV stéréo, TapeBytes utilise TVBLK005 si la disposition croisée des derniers blocs raccourcit l’enregistrement. Le décodeur lit aussi les formats précédents et peut relire les blocs avec un suivi temporel sans référence 3 kHz.

Le [prototype C60 DQPSK stéréo](../audio-modes.md#experimental-c60-prototype) estime environ **4,28 Mo de données empaquetées** sur les deux faces à 6 000 bit/s par canal. Cette estimation logicielle reste à vérifier avec votre platine et votre bande.

## Matériel et limites

Le mode par défaut demande une platine stéréo avec LINE IN/OUT et une interface audio stéréo. La capture nécessite HTTPS ou localhost et l'autorisation audio. Le pilote aide à corriger les variations de vitesse, mais ne restaure ni les échantillons perdus ni un signal écrêté. Gardez les originaux. TapeBytes n'est ni un décodeur universel de cassettes d'anciens ordinateurs ni un convertisseur musical en MP3.

```sh
git clone https://github.com/Silverkron/tapebytes.git
cd tapebytes
npm run build
npm test
npm run dev
```

Node.js 22+ et Python 3 sont requis, sans dépendances npm à installer. Ouvrez [localhost:8765/fr/](http://127.0.0.1:8765/fr/).

Les fichiers sont traités localement ; la configuration du site inclut cependant Google Tag Manager. [Confidentialité en anglais](../privacy.md). Cette présentation et le guide sont traduits ; la référence technique complète reste en anglais. Aucune licence générale du projet n'est actuellement fournie : un dépôt public ne constitue pas à lui seul une licence open source.
