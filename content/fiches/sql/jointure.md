---
mot: JOINTURE
titre: Jointure
niveau: 2
voir_aussi: [ETRANGERE, UNION, INDEX]
docs:
  - titre: Documentation PostgreSQL – Joins Between Tables
    url: https://www.postgresql.org/docs/current/tutorial-join.html
---

## Définition

Une **jointure** combine les lignes de deux tables à partir d'une condition, en général l'égalité d'une clé étrangère et d'une clé primaire. **`INNER JOIN`** ne garde que les lignes qui ont une correspondance des deux côtés ; **`LEFT JOIN`** garde toutes les lignes de gauche, avec des `NULL` quand il n'y a pas de correspondance.

## Analogie

Rapprocher une liste d'invités et un plan de table : l'`INNER JOIN` ne garde que les invités placés, le `LEFT JOIN` garde tous les invités, même ceux sans table.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris'), (3, 'Grace', 'Lyon');

CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER, montant REAL);
INSERT INTO commande VALUES (10, 1, 30.0), (11, 1, 12.5), (12, 2, 80.0);

SELECT c.nom, o.montant FROM client c INNER JOIN commande o ON o.client_id = c.id;
SELECT c.nom, count(o.id) AS nb FROM client c LEFT JOIN commande o ON o.client_id = c.id GROUP BY c.nom;
-- Grace apparaît avec 0 commande grâce au LEFT JOIN
```

## Pièges courants

- Oublier la condition `ON` : produit cartésien (chaque ligne avec chaque ligne).
- Utiliser `INNER JOIN` et perdre sans le voir les lignes sans correspondance.
- Joindre sur des colonnes non indexées dans de grosses tables.

## À retenir

- `INNER` : seulement les correspondances.
- `LEFT` : tout à gauche, `NULL` sinon.
- Toujours une condition `ON` sur des clés.
