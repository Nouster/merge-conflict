---
mot: CODEC
titre: "CODEC : compression audio ou vidéo"
niveau: 3
voir_aussi: [SDP, FRAME]
docs:
  - titre: "MDN – Glossaire : codec"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Codec
defis:
  - affirmation: "Le codec est l'algorithme qui compresse et décompresse le flux."
    reponse: vrai
    explication: "Le conteneur range les données ; le codec les compresse et les décompresse."
    phrase: "Le codec compresse et décompresse, le conteneur range le résultat."
  - affirmation: "Le format `.mp4` désigne forcément un seul codec."
    reponse: faux
    explication: "Un conteneur MP4 peut contenir différents codecs vidéo et audio."
    phrase: "Confondre le conteneur (`.mp4`, `.webm`) avec le codec : un même conteneur accepte plusieurs codecs."
---

## Définition

Un **codec** est l'algorithme qui compresse un flux audio ou vidéo pour l'envoyer, puis le décompresse à la lecture. Le conteneur (MP4, WebM) range le résultat : il ne fixe pas à lui seul le codec.

## Analogie

Une valise et sa méthode de pliage : la valise est le conteneur, le pliage est le codec.

## En pratique

```javascript
const ok = MediaRecorder.isTypeSupported('video/webm;codecs=vp9');
console.log(ok);
```

## Pièges courants

- Confondre le conteneur (`.mp4`, `.webm`) avec le codec : un même conteneur accepte plusieurs codecs.
- Supposer qu'un codec est supporté partout : `isTypeSupported` répond selon le navigateur.

## À retenir

- Le codec compresse et décompresse, le conteneur range le résultat.
- Un navigateur peut refuser un codec envoyé par le serveur : testez avec `isTypeSupported`.
