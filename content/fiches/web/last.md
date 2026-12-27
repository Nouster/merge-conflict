---
mot: "LAST"
titre: "Dernière page"
niveau: 2
voir_aussi: [NEXT, PREVIOUS]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Link
defis:
  - reponse: vrai
    affirmation: "La RFC 8288 normalise les relations de pagination comme first, last, next et prev."
    explication: "La RFC 8288 définit cette valeur de relation pour la pagination."
    phrase: "La RFC 8288 normalise les relations de pagination comme first, last, next et prev."
  - reponse: faux
    affirmation: "Le lien last renvoie toujours l'élément le plus récent de la base."
    explication: "Le lien last pointe vers une page de résultats, pas vers un élément."
    phrase: "Ne pas confondre last et le tri : le lien last mène à une page, il ne change pas l'ordre des résultats."
---

## Définition

Dans une pagination, **last** désigne le lien vers la dernière page de résultats, transmis dans l'en-tête `Link` ou dans la réponse. Il permet au client d'atteindre la fin de la liste sans deviner le nombre de pages.

## Analogie

C'est le bouton « Dernière page » d'un moteur de recherche, qu'on utilise sans connaître le nombre total de pages.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: application/json
Link: <https://api.example.com/articles?page=9>; rel="last"
```

## Pièges courants

- Ne pas confondre last et le tri : le lien last mène à une page, il ne change pas l'ordre des résultats.
- Un lien last absent ne prouve pas qu'il n'y a qu'une page : le serveur peut ne pas l'exposer.

## À retenir

- Le lien last indique la fin de la liste paginée.
- La RFC 8288 normalise les relations de pagination comme first, last, next et prev.
