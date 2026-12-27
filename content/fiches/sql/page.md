---
mot: PAGE
titre: PAGE
niveau: 1
voir_aussi: ["LIMIT", "OFFSET", "TRI"]
docs:
  - titre: "Documentation PostgreSQL – LIMIT et OFFSET"
    url: https://www.postgresql.org/docs/current/queries-limit.html
defis:
  - affirmation: "Sans `ORDER BY`, les pages successives sont toujours cohérentes."
    reponse: faux
    explication: "Sans tri, l’ordre n’est pas garanti."
    phrase: "Paginer sans `ORDER BY` : les pages ne sont pas fiables."
  - affirmation: "`LIMIT` et `OFFSET` permettent de découper un résultat en pages."
    reponse: vrai
    explication: "LIMIT donne le nombre de lignes, OFFSET en saute."
    phrase: "Une page = une portion du résultat."
---

## Définition

Une **page** est une portion d’un long résultat. On la demande avec `LIMIT` (combien de lignes) et `OFFSET` (combien on saute). Au niveau du moteur, une page désigne aussi un bloc de stockage sur disque.

## Analogie

Un livre : on tourne les pages pour lire un morceau à la fois, sans tout lire d’un coup.

## En pratique

```sql
CREATE TABLE article (id INTEGER PRIMARY KEY, titre TEXT);
INSERT INTO article (titre) VALUES ('A'), ('B'), ('C'), ('D'), ('E');

-- Page 2, de 2 lignes : C et D
SELECT id, titre FROM article ORDER BY id LIMIT 2 OFFSET 2;
```

## Pièges courants

- Paginer sans `ORDER BY` : les pages ne sont pas fiables.
- Un `OFFSET` très grand oblige la base à lire et jeter beaucoup de lignes : c’est lent.

## À retenir

- Une page = une portion du résultat.
- `LIMIT` et `OFFSET`, toujours avec `ORDER BY`.
- Un grand décalage coûte cher.
