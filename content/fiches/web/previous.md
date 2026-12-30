---
mot: "PREVIOUS"
titre: "Page précédente"
niveau: 2
voir_aussi: [LAST, NEXT]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Link
defis:
  - reponse: vrai
    affirmation: "La RFC 8288 enregistre des relations de pagination comme first, last, next et prev."
    explication: "previous désigne la page qui précède la page courante."
    phrase: "La RFC 8288 enregistre des relations de pagination comme first, last, next et prev."
  - reponse: faux
    affirmation: "Le lien previous indique toujours la première page de la liste."
    explication: "previous ramène en arrière d'une page, pas à la première page."
    phrase: "Ne pas confondre previous et next : previous ramène en arrière, next avance dans la liste."
---

## Définition

Dans une pagination, **previous** désigne le lien vers la page précédente d'une liste, exposé dans l'en-tête `Link` ou dans la réponse. Il permet de revenir en arrière sans recalculer les pages.

## Analogie

C'est le bouton « Précédent » d'une liste de résultats.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: application/json
Link: <https://api.example.com/articles?page=2>; rel="previous"
```

## Pièges courants

- Ne pas confondre previous et next : previous ramène en arrière, next avance dans la liste.
- Le lien previous est absent sur la première page, ce qui ne signale pas une erreur.

## À retenir

- Le lien previous ramène à la page précédente d'une liste paginée.
- La RFC 8288 enregistre des relations de pagination comme first, last, next et prev.
