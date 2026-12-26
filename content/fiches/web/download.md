---
mot: DOWNLOAD
titre: Téléchargement
niveau: 1
voir_aussi: [FTP, REQUEST, HEADER]
docs:
  - titre: MDN – Requêtes Range
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Range_requests
defis:
  - affirmation: "Une requête Range permet de reprendre un téléchargement au bon octet."
    reponse: vrai
    explication: "L'en-tête Range demande une partie précise du fichier, à partir d'un octet donné."
    phrase: "Croire qu'un téléchargement repart toujours de zéro après une coupure : avec Range, le serveur peut reprendre au bon octet."
  - affirmation: "Un fichier téléchargé est forcément sûr, puisqu'il vient d'un serveur."
    reponse: faux
    explication: "Un serveur peut être compromis ou un lien trompeur : la source et la somme de contrôle comptent."
    phrase: "Croire qu'un fichier téléchargé est forcément sûr : vérifiez la source et, si possible, une somme de contrôle."
---

## Définition

Un **téléchargement** (download) copie un fichier depuis un serveur vers votre appareil. Le navigateur peut reprendre un téléchargement interrompu grâce aux requêtes **Range**, qui demandent seulement une partie du fichier.

## Analogie

Recopier un livre à la bibliothèque en reprenant à la page où on s'était arrêté.

## En pratique

```http
GET /video.mp4 HTTP/1.1
Range: bytes=1048576-
```

## Pièges courants

- Croire qu'un fichier téléchargé est forcément sûr : vérifiez la source et, si possible, une somme de contrôle.
- Croire qu'un téléchargement repart toujours de zéro après une coupure : avec Range, le serveur peut reprendre au bon octet.

## À retenir

- Télécharger = copier un fichier du serveur vers son appareil.
- L'en-tête Range permet de reprendre à un octet donné.
