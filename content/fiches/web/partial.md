---
mot: PARTIAL
titre: 206 Partial Content
niveau: 3
voir_aussi: []
docs:
- titre: Documentation 206 Partial Content
  url: https://developer.mozilla.org/fr/docs/Web/HTTP/Status/206
defis:
- affirmation: Le statut 206 signale un succès qui ne porte que sur une partie.
  reponse: vrai
  explication: Un serveur peut ignorer Range et renvoyer la ressource entière.
  phrase: Un serveur peut ignorer Range et renvoyer la ressource entière.
- affirmation: Un serveur répond toujours 206 à une requête qui contient Range.
  reponse: faux
  explication: Un serveur peut répondre 200 avec tout le fichier.
  phrase: 'Supposer que Range est toujours respecté : un serveur peut répondre 200 avec tout le fichier.'
---

## Définition

Le statut 206 indique que **le serveur ne renvoie que la portion demandée** par l'en-tête Range. On peut ainsi reprendre un téléchargement ou sauter dans une vidéo.

## Analogie

Demander à la photocopieuse les pages 10 à 20 au lieu de refaire tout le classeur.

## En pratique

```http
GET /video.mp4 HTTP/1.1
Range: bytes=0-999

HTTP/1.1 206 Partial Content  # seule la tranche demandée
Content-Range: bytes 0-999/5000
```

## Pièges courants

- Supposer que Range est toujours respecté : un serveur peut répondre 200 avec tout le fichier.
- Traiter 206 comme une erreur : c'est un succès, comme les autres codes 2xx.

## À retenir

- Un serveur peut ignorer Range et renvoyer la ressource entière.
- Content-Range indique la tranche renvoyée.
