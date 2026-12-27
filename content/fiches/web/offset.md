---
mot: OFFSET
titre: "Décalage d'une plage HTTP"
niveau: 2
voir_aussi: [BINARY, GZIP]
docs:
  - titre: "MDN – En-tête Range"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Range
defis:
  - affirmation: "Une réponse partielle utilise le statut `206 Partial Content`."
    reponse: vrai
    explication: "206 signale une plage ; 200 signale le fichier entier."
    phrase: "Une réponse partielle utilise le statut `206 Partial Content`."
  - affirmation: "Un serveur qui ignore `Range` renvoie seulement l'octet demandé en 206."
    reponse: faux
    explication: "Sans prise en charge de Range, il renvoie tout avec 200."
    phrase: "Un serveur qui ignore `Range` répond `200 OK` avec tout le fichier."
---

## Définition

Le **décalage** est la position de départ d'une plage demandée, exprimée en octets depuis le début de la ressource : dans `Range: bytes=500-`, il vaut 500. Le serveur renvoie alors les octets à partir de ce point.

## Analogie

Demander un livre à partir de la page 50 plutôt que depuis la couverture.

## En pratique

```http
GET /video.mp4 HTTP/1.1
Host: exemple.fr
Range: bytes=500-
```

## Pièges courants

- Oublier que la plage est inclusive : `bytes=0-99` donne 100 octets, pas 99.
- Un serveur qui ignore `Range` répond `200 OK` avec tout le fichier.

## À retenir

- Le décalage se lit dans `bytes=500-` : la plage commence à l'octet 500.
- Une réponse partielle utilise le statut `206 Partial Content`.
