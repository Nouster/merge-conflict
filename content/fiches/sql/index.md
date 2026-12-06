---
mot: INDEX
titre: Index
niveau: 2
voir_aussi: [CLE, WHERE, JOINTURE, TRI]
docs:
  - titre: Documentation PostgreSQL – Indexes
    url: https://www.postgresql.org/docs/current/indexes.html
---

## Définition

Un **index** est une structure (souvent un arbre B) qui permet à la base de trouver des lignes **sans lire toute la table**, comme l'index à la fin d'un livre. Il accélère `WHERE`, `JOIN` et `ORDER BY` sur les colonnes indexées, mais ralentit un peu les écritures et prend de la place.

## Analogie

L'index d'un livre de cuisine : pour trouver « tarte aux pommes », on va à la lettre T plutôt que de feuilleter les 300 pages.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris'), (3, 'Grace', 'Lyon');

CREATE INDEX idx_client_ville ON client (ville);
EXPLAIN QUERY PLAN SELECT nom FROM client WHERE ville = 'Lyon';
-- SEARCH client USING INDEX idx_client_ville (ville=?)
```

## Pièges courants

- Indexer toutes les colonnes : les écritures ralentissent pour rien.
- Filtrer avec une fonction (`lower(ville) = …`) : l'index n'est pas utilisé.
- Oublier d'indexer les clés étrangères utilisées dans les jointures.

## À retenir

- Accélère lectures, jointures et tris.
- Coûte en écriture et en place.
- Vérifier avec `EXPLAIN`.
