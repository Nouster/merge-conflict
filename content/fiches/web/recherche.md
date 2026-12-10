---
mot: RECHERCHE
titre: Recherche dans une API
niveau: 2
voir_aussi: [FILTRAGE, QUERY, PAGINATION]
docs:
  - titre: Microsoft – Bonnes pratiques de conception d'API web
    url: https://learn.microsoft.com/fr-fr/azure/architecture/best-practices/api-design
defis:
  - affirmation: "Une recherche plein texte se fait avec `POST /rechercher`."
    reponse: faux
    explication: "Un `GET` avec un paramètre suffit."
    phrase: "Une recherche simple tient dans un `GET` avec un paramètre comme `q`."
  - affirmation: "Une recherche renvoie souvent une liste paginée."
    reponse: vrai
    explication: "Les résultats peuvent être nombreux."
    phrase: "Ses résultats arrivent souvent paginés."
---

## Définition

La **recherche** trouve les éléments qui contiennent un **texte libre**, là où le filtrage teste des champs précis. On la passe en général dans un paramètre de requête : `GET /livres?q=dune`. Les résultats arrivent **paginés**.

## Analogie

La barre de recherche d'une bibliothèque, à côté des filtres par rayon.

## En pratique

```http
GET /livres?q=dune&page=1 HTTP/1.1
Host: api.exemple.fr
```

## Pièges courants

- Créer un verbe dans l'adresse : `/rechercherLivres`.
- Renvoyer tous les résultats d'un coup, sans pagination.

## À retenir

- Une recherche simple tient dans un `GET` avec un paramètre comme `q`.
- Ses résultats arrivent souvent paginés.
