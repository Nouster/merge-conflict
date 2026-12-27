---
mot: LAST
titre: LAST
niveau: 1
voir_aussi: [TRI, "NULL", DESC]
docs:
  - titre: Documentation PostgreSQL – ORDER BY
    url: https://www.postgresql.org/docs/current/queries-order.html
defis:
  - affirmation: "Sans ORDER BY, NULLS LAST garantit l'ordre des résultats."
    reponse: faux
    explication: "NULLS LAST ne règle que la place des NULL dans un tri ; sans ORDER BY, il n'y a pas de tri."
    phrase: "NULLS LAST n'a aucun effet sans ORDER BY."
  - affirmation: "Le classement des NULL dans un tri varie selon la base."
    reponse: vrai
    explication: "PostgreSQL considère NULL comme plus grand, SQLite comme plus petit."
    phrase: "Le classement des NULL dépend de la base."
---

## Définition

**`NULLS LAST`** place les valeurs `NULL` à la fin d'un tri, avec `ORDER BY … NULLS LAST`. Le « dernier » désigne ici la fin du résultat trié.

## Analogie

Une file d'attente triée par arrivée : les personnes sans rendez-vous passent en dernier, quoi qu'il arrive.

## En pratique

```sql
CREATE TABLE score (joueur TEXT, points INTEGER);
INSERT INTO score (joueur, points) VALUES ('Ada', 40), ('Alan', NULL), ('Grace', 75);

SELECT joueur, points
FROM score
ORDER BY points DESC NULLS LAST;
```

## Pièges courants

- Compter sur le placement par défaut des `NULL` : il change selon la base (PostgreSQL et SQLite diffèrent).
- Oublier que `NULLS LAST` ne trie pas à lui seul.

## À retenir

- NULLS LAST n'a aucun effet sans ORDER BY.
- Le classement des NULL dépend de la base.
- ORDER BY ... NULLS LAST met les NULL à la fin.
