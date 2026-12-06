---
mot: REQUETE
titre: Requête SQL
niveau: 1
voir_aussi: [SELECT, WHERE, JOINTURE]
docs:
  - titre: Documentation PostgreSQL – Querying a Table
    url: https://www.postgresql.org/docs/current/tutorial-select.html
---

## Définition

Une **requête** est une instruction SQL envoyée à la base : lire (`SELECT`), écrire (`INSERT`, `UPDATE`, `DELETE`) ou modifier la structure (`CREATE`, `ALTER`). SQL est **déclaratif** : on décrit le résultat voulu, et la base choisit elle-même comment l'obtenir (le **plan d'exécution**).

## Analogie

Commander au restaurant : on dit quel plat on veut, pas comment le cuisiner. Le chef choisit la méthode.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris'), (3, 'Grace', 'Lyon');

SELECT ville, count(*) AS clients
FROM client
GROUP BY ville
ORDER BY clients DESC;
EXPLAIN QUERY PLAN SELECT * FROM client WHERE id = 2;   -- comment la base s'y prend
```

## Pièges courants

- Écrire des boucles en Java qui lancent une requête par ligne (problème « N+1 »).
- Construire la requête par concaténation de texte saisi : injection SQL.
- Ignorer le plan d'exécution d'une requête lente.

## À retenir

- SQL décrit le résultat, pas la méthode.
- Une requête bien écrite remplace des boucles.
- `EXPLAIN` pour comprendre une requête lente.
