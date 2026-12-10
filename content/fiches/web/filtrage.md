---
mot: FILTRAGE
titre: Filtrage d'une collection
niveau: 2
voir_aussi: [QUERY, PAGINATION, RECHERCHE]
docs:
  - titre: Microsoft – Bonnes pratiques de conception d'API web
    url: https://learn.microsoft.com/fr-fr/azure/architecture/best-practices/api-design
defis:
  - affirmation: "On filtre une collection en créant une URL par filtre : `/livres-payes`."
    reponse: faux
    explication: "On ajoute des paramètres de requête."
    phrase: "On filtre avec des paramètres de requête après `?`."
  - affirmation: "Plusieurs filtres se combinent avec `&`."
    reponse: vrai
    explication: "`?statut=paye&ville=Lyon`."
    phrase: "Plusieurs filtres se combinent avec `&`."
---

## Définition

Le **filtrage** garde seulement les éléments d'une collection qui répondent à des critères. On le passe en **paramètres de requête** après `?` : `/commandes?statut=paye`. Plusieurs filtres se combinent avec `&`.

## Analogie

Les cases à cocher d'un site de vente : prix, taille, couleur.

## En pratique

```http
GET /commandes?statut=paye&ville=Lyon HTTP/1.1
Host: api.exemple.fr
```

## Pièges courants

- Créer une adresse par filtre au lieu de paramètres.
- Renvoyer toute la base puis filtrer côté client.

## À retenir

- On filtre avec des paramètres de requête après `?`.
- Plusieurs filtres se combinent avec `&`.
