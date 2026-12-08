---
mot: PAGINATION
titre: Pagination
niveau: 2
voir_aussi: [QUERY, RESSOURCE, HATEOAS]
docs:
  - titre: Microsoft – Bonnes pratiques de conception d'API web
    url: https://learn.microsoft.com/fr-fr/azure/architecture/best-practices/api-design
defis:
  - affirmation: "Renvoyer toute la collection d'un coup est plus simple et sans risque."
    reponse: faux
    explication: "La réponse devient énorme et lente quand la collection grandit."
    phrase: "Renvoyer toute la collection d'un coup : la réponse devient énorme et lente."
  - affirmation: "Sans tri stable, deux pages peuvent contenir les mêmes éléments."
    reponse: vrai
    explication: "L'ordre doit être le même d'une page à l'autre."
    phrase: "Oublier un ordre de tri stable : les pages se recoupent."
---

## Définition

La **pagination** découpe une longue collection en **pages** : le client demande un morceau à la fois, et la réponse dit comment obtenir la suite. Deux façons courantes : un **numéro de page** (`?page=3&taille=20`) ou un **curseur** (`?apres=42`), plus fiable quand la liste bouge.

## Analogie

Les pages d'un catalogue : on ne t'imprime pas les 10 000 produits d'un coup.

## En pratique

```http
GET /livres?page=2&taille=20 HTTP/1.1
Host: api.exemple.fr

HTTP/1.1 200 OK
Content-Type: application/json

{"elements": [{"id": 21}, {"id": 22}], "page": 2, "total": 143, "suivant": "/livres?page=3&taille=20"}
```

## Pièges courants

- Renvoyer toute la collection d'un coup : la réponse devient énorme et lente.
- Paginer par numéro de page une liste qui bouge : des éléments sautent ou apparaissent deux fois.
- Oublier un ordre de tri stable : les pages se recoupent.

## À retenir

- Un morceau à la fois, avec un lien vers la suite.
- Page et taille, ou curseur.
- Un tri stable, toujours.
