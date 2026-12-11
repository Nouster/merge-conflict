---
mot: RANGE
titre: En-tête Range
niveau: 2
voir_aussi: [ENTETE, CORPS, STATUT]
docs:
  - titre: MDN – Requêtes de plage HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Range_requests
defis:
  - affirmation: "Un serveur qui accepte `Range` répond 200 avec la partie demandée."
    reponse: faux
    explication: "Il répond 206 Partial Content."
    phrase: "Une réponse à `Range` arrive avec le code 206 Partial Content."
  - affirmation: "`Range` permet de reprendre un téléchargement interrompu."
    reponse: vrai
    explication: "On demande la suite."
    phrase: "`Range` permet de reprendre un téléchargement interrompu."
---

## Définition

**Range** demande seulement **une partie** d'une ressource, en octets : `Range: bytes=0-1023`. Le serveur répond **206 Partial Content**. Cela sert à reprendre un téléchargement ou à avancer dans une vidéo.

## Analogie

Demander à la bibliothèque une photocopie du chapitre 3, pas le livre entier.

## En pratique

```http
GET /video.mp4 HTTP/1.1
Range: bytes=1000-1999

HTTP/1.1 206 Partial Content
Content-Range: bytes 1000-1999/50000
```

## Pièges courants

- Ignorer `Range` sur de gros fichiers : chaque reprise recommence à zéro.
- Confondre le code 206 avec une erreur.

## À retenir

- Une réponse à `Range` arrive avec le code 206 Partial Content.
- `Range` permet de reprendre un téléchargement interrompu.
