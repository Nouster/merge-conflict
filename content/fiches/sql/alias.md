---
mot: ALIAS
titre: Alias
niveau: 2
voir_aussi: [JOINTURE, SELECT, VUE]
docs:
  - titre: Documentation PostgreSQL – Table and Column Aliases
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-TABLE-ALIASES
defis:
  - affirmation: "L'alias d'une colonne est utilisable dans le `WHERE` de la même requête."
    reponse: faux
    explication: "Il n'existe pas encore à ce moment-là."
    phrase: "Utiliser l'alias d'une colonne dans le `WHERE` de la même requête : il n'existe pas encore à ce moment-là."
  - affirmation: "Un alias est indispensable pour joindre une table avec elle-même."
    reponse: vrai
    explication: "Sinon, impossible de distinguer les deux côtés."
    phrase: "Indispensable pour joindre une table avec elle-même."
---

## Définition

Un **alias** est un nom court donné à une table ou à une colonne **le temps d'une requête**, avec `AS`. Il rend les jointures lisibles et permet de joindre une table avec elle-même.

## Analogie

Un surnom dans une conversation : « Jean-Baptiste » devient « JB » le temps de la discussion, sans changer son état civil.

## En pratique

```sql
CREATE TABLE employe (id INTEGER PRIMARY KEY, nom TEXT, manager_id INTEGER);
INSERT INTO employe VALUES (1, 'Ada', NULL), (2, 'Alan', 1);

SELECT e.nom AS employe, m.nom AS manager
FROM employe AS e
JOIN employe AS m ON m.id = e.manager_id;   -- Alan, Ada
```

## Pièges courants

- Utiliser l'alias d'une colonne dans le `WHERE` de la même requête : il n'existe pas encore à ce moment-là.
- Des alias d'une lettre sans rapport (`a`, `b`, `c`) : la requête devient illisible.

## À retenir

- Un nom court, le temps d'une requête.
- Indispensable pour joindre une table avec elle-même.
