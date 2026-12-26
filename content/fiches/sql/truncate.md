---
mot: TRUNCATE
titre: TRUNCATE
niveau: 1
voir_aussi: ["DELETE", "DROP", "REMOVE"]
docs:
  - titre: "Documentation PostgreSQL – TRUNCATE"
    url: https://www.postgresql.org/docs/current/sql-truncate.html
defis:
  - affirmation: "`TRUNCATE` accepte un `WHERE` pour ne vider qu’une partie de la table."
    reponse: faux
    explication: "Il n’accepte pas de WHERE ; pour une partie, on prend DELETE."
    phrase: "Vider une table référencée par une clé étrangère : PostgreSQL refuse sans `CASCADE`."
  - affirmation: "`TRUNCATE` vide toute la table d’un coup, sans condition."
    reponse: vrai
    explication: "C’est sa définition."
    phrase: "`TRUNCATE` vide toute la table."
---

## Définition

**`TRUNCATE`** vide une table entière, d’un coup, sans condition. C’est plus rapide qu’un `DELETE` sans `WHERE`. SQLite n’a pas `TRUNCATE` : on écrit alors `DELETE FROM`.

## Analogie

Vider une caisse de tickets d’un seul geste, sans trier ce qu’elle contient.

## En pratique

```sql
CREATE TABLE journal (id INTEGER PRIMARY KEY, message TEXT);
INSERT INTO journal (message) VALUES ('ok'), ('erreur');

-- SQLite : pas de TRUNCATE, on vide avec DELETE
DELETE FROM journal;
SELECT COUNT(*) FROM journal;
```

## Pièges courants

- Vider une table référencée par une clé étrangère : PostgreSQL refuse sans `CASCADE`.
- Croire que `TRUNCATE` garde une trace ligne par ligne : il ne déclenche pas les `DELETE` triggers.

## À retenir

- `TRUNCATE` vide toute la table.
- Pas de `WHERE` avec `TRUNCATE`.
- SQLite : `DELETE FROM` à la place.
