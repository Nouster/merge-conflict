---
mot: COUNT
titre: COUNT
niveau: 1
voir_aussi: [SELECT, "NULL", DISTINCT]
docs:
  - titre: Documentation PostgreSQL – Aggregate Functions
    url: https://www.postgresql.org/docs/current/functions-aggregate.html
---

## Définition

**`COUNT`** compte des lignes. `COUNT(*)` compte toutes les lignes ; `COUNT(colonne)` seulement celles où la colonne n'est **pas NULL**.

## Analogie

Compter les invités présents, ou seulement ceux qui ont rendu leur carton réponse : ce n'est pas le même chiffre.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris'), (3, 'Grace', 'Lyon');

SELECT COUNT(*) FROM client;                       -- 3
SELECT COUNT(*) FROM client WHERE ville = 'Lyon';  -- 2
```

## Pièges courants

- Compter une colonne qui contient des NULL en croyant compter toutes les lignes.
- Ramener toutes les lignes dans l'application pour les compter en Java.

## À retenir

- `COUNT(*)` : toutes les lignes.
- `COUNT(colonne)` : sans les NULL.
