---
mot: SORTING
titre: "Sorting"
niveau: 2
voir_aussi: [SORT, PATHS]
docs:
  - titre: "MDN – Array.prototype.sort()"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
defis:
  - affirmation: "Trier après la pagination classe tout le jeu de données."
    reponse: faux
    explication: "On ne trie que les éléments de la page reçue ; le reste n'est pas pris en compte."
    phrase: "Trier après la pagination ne classe que la page affichée, pas tout le jeu de données."
  - affirmation: "Trier dans la base de données évite de charger toutes les lignes en mémoire."
    reponse: vrai
    explication: "La base renvoie directement la page triée, sans transférer les lignes inutiles."
    phrase: "Trier côté base de données (ORDER BY) évite de charger toutes les lignes."
---

## Définition

Le **tri** (sorting) réorganise une collection selon un critère ; dans une API, on le demande souvent par un paramètre comme « ?sort=prix ».

## Analogie

Ranger une bibliothèque par auteur plutôt que par date d'arrivée : les livres sont les mêmes, l'ordre change.

## En pratique

```http
GET /produits?sort=prix,asc&page=2 HTTP/1.1
Host: boutique.exemple.fr
```

## Pièges courants

- Trier côté base de données (ORDER BY) évite de charger toutes les lignes.
- Trier après la pagination ne classe que la page affichée, pas tout le jeu de données.

## À retenir

- Sorting = réordonner selon un critère.
- En API, trier en amont, dans la requête ou la base.
