---
mot: SELECT
titre: SELECT
niveau: 1
voir_aussi: [WHERE, TRI, JOINTURE, REQUETE]
docs:
  - titre: Documentation PostgreSQL – SELECT
    url: https://www.postgresql.org/docs/current/sql-select.html
defis:
  - affirmation: "`SELECT *` est recommandé dans le code d'une application."
    reponse: faux
    explication: "On charge des colonnes inutiles et le code casse si la table change."
    phrase: "`SELECT *` dans le code d'une application : on charge des colonnes inutiles et le code casse si la table change."
  - affirmation: "Il vaut mieux filtrer et trier dans la base que dans Java."
    reponse: vrai
    explication: "La base est faite pour ça."
    phrase: "Filtrer et trier dans la base."
---

## Définition

**`SELECT`** lit des données. On choisit les **colonnes** (`SELECT nom, ville`), la **table** (`FROM`), puis on peut filtrer (`WHERE`), trier (`ORDER BY`), regrouper (`GROUP BY`) et limiter (`LIMIT`). Le résultat est lui-même une table.

## Analogie

Demander à un bibliothécaire « les titres des romans de 2020, par ordre alphabétique » : il ne vous donne que ce que vous avez demandé, dans l'ordre voulu.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris'), (3, 'Grace', 'Lyon');

SELECT nom, ville
FROM client
WHERE ville = 'Lyon'
ORDER BY nom;
```

## Pièges courants

- `SELECT *` dans le code d'une application : on charge des colonnes inutiles et le code casse si la table change.
- Compter sur un ordre des résultats sans `ORDER BY`.
- Récupérer toute la table pour filtrer ensuite en Java.

## À retenir

- `SELECT colonnes FROM table WHERE … ORDER BY …`.
- Nommer les colonnes utiles.
- Filtrer et trier dans la base.
