<!-- Language: fr -->

Source: https://tapebytes.lucasciacca.com/fr/decode/

Récupérer des fichiers depuis une cassette ou un WAV — TapeBytes

Récupérez des fichiers depuis un WAV enregistré ou une entrée stéréo. TapeBytes suit les variations de vitesse et vérifie les fichiers avec CRC32 et SHA-256.

03 / DU SON AUX FICHIERS

# Récupérer des fichiers depuis une cassette.

Ouvrez un WAV ou capturez le son pendant la lecture de la cassette. TapeBytes vérifie les fichiers avant leur téléchargement.

✓ Tout reste sur cet appareil CRC32 + SHA-256

Entrée audio

Si votre périphérique est absent, cliquez sur Actualiser et autorisez l’accès au microphone.

Playback

Choisissez une entrée et activez le moniteur. La capture démarre séparément.

Canaux audio Stéréo

Mono

TapeBytes propose Mono ou Stéréo selon les canaux fournis par l’appareil. Vous pouvez modifier ce choix et indiquer si vous avez enregistré le son de référence.

Signal de référence

Les données passent à gauche. Le son continu à droite aide à suivre la vitesse de la bande. Pour transmettre les données sur les deux canaux, désactivez le son de référence.

Branchements et fonctionnement

En Mono, utilisez une seule piste isolée. Avec une copie des données en stéréo, gardez les deux pistes. Avec deux copies, une piste complète peut suffire si tous ses blocs sont lisibles. Conservez les deux canaux pour utiliser le son de référence.

01 / ENTRÉE CASSETTE

## Depuis votre platine cassette

STEREO / PCM

L · Données −∞ dBFS

Spectre des fréquences 0 — 8 kHz

R · Référence −∞ dBFS

Spectre des fréquences 0 — 8 kHz

R · Référence Fréquence de référence mesurée — Hz

Activez l’entrée pour mesurer la référence.

Auto stop

ⓘ

Après avoir détecté un signal, TapeBytes attend que tous les canaux restent assez silencieux pendant la durée choisie. Il arrête la capture et lance le décodage. Si le bruit empêche l’arrêt, arrêtez la capture manuellement.

Délai sans signal

L’autorisation audio est demandée au besoin. La capture continue jusqu’à l’arrêt et utilise la mémoire du navigateur.

OU / FICHIER WAV

## Depuis un fichier audio

Choisissez le WAV généré par TapeBytes ou celui que vous avez capturé depuis la platine.

Choisir un fichier WAV Détection automatique du profil · canaux audio séparés

Utilisez ce bouton pour vérifier le dernier WAV généré avant de l’enregistrer sur cassette.

## Vérifiés avant le téléchargement

TapeBytes contrôle les fragments lus dans l’audio, puis vérifie le contenu des fichiers reconstitués. Une fois les contrôles réussis, téléchargez les fichiers ci-dessous.

✓ CRC32 + SHA-256

Réglages de récupération et détails du format

Pour capturer en stéréo, branchez la gauche sur l’entrée 1 et la droite sur l’entrée 2. TapeBytes conserve les deux canaux si l’appareil les fournit séparément. L’écoute de contrôle utilise le canal gauche.

Gardez le son de référence activé s’il a été enregistré à droite. Désactivez-le pour un enregistrement mono ou des données sur les deux canaux.

Vérifier l’entrée et les filtres

À propos de Playback

Écoutez sur la sortie par défaut. Désactivé au départ ; utilisez un casque avec un micro. S’arrête en quittant la page.

Gardez les canaux gauche et droit séparés. Alignez les fréquences d’échantillonnage d’entrée et de sortie et évitez de mélanger l’écoute directe à la lecture. Avec la Fast Track Pro, réglez Mix sur PB pendant l’enregistrement.

Corriger automatiquement l’écart constant de vitesse

Le son de départ aide à corriger un écart moyen de vitesse. Dans les tests logiciels, la correction a fonctionné jusqu’à ±5 %. S’il manque des fragments FSK, TapeBytes peut réessayer en suivant les sons des données.

Le son de départ aide à mesurer l’écart moyen de vitesse. S’il manque des données, TapeBytes peut décaler la lecture des sons et réessayer.

Fichiers récupérés VÉRIFIÉ
