---
mot: WITH
titre: WITH (CTE)
niveau: 3
voir_aussi: [VUE, JOINTURE, AGREGAT]
docs:
  - titre: Documentation PostgreSQL – WITH Queries
    url: https://www.postgresql.org/docs/current/queries-with.html
defis:
  - affirmation: "Une CTE (`WITH`) est toujours calculée une seule fois puis mise en cache."
    reponse: faux
    explication: "Cela dépend de la base et de la version."
    phrase: "Croire qu'elle est toujours calculée une seule fois et mise en cache : cela dépend de la base et de la version."
  - affirmation: "`WITH RECURSIVE` permet de parcourir des arbres."
    reponse: vrai
    explication: "Comme une hiérarchie de catégories."
    phrase: "`RECURSIVE` pour les arbres."
---

## Définition

**`WITH`** déclare une **sous-requête nommée** (CTE, *Common Table Expression*) en tête de requête. On découpe une requête compliquée en étapes lisibles ; avec `RECURSIVE`, on parcourt une hiérarchie.

## Analogie

Préparer ses ingrédients dans des bols étiquetés avant de cuisiner : la recette se lit étape par étape.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER REFERENCES client(id), montant REAL, date TEXT);
INSERT INTO client VALUES (1, 'Ada'), (2, 'Alan');
INSERT INTO commande VALUES (10, 1, 42, '2026-12-01'), (11, 1, 8, '2026-12-02'), (12, 2, 5, '2026-12-02');

WITH ventes AS (
  SELECT client_id, SUM(montant) AS total FROM commande GROUP BY client_id
)
SELECT c.nom, v.total FROM ventes AS v JOIN client AS c ON c.id = v.client_id
WHERE v.total > 10;   -- Ada, 50
```

## Pièges courants

- Croire qu'elle est toujours calculée une seule fois et mise en cache : cela dépend de la base et de la version.
- Empiler dix CTE pour une requête simple : la lisibilité recule.

## À retenir

- Une sous-requête nommée, en tête.
- Découpe une requête en étapes.
- `RECURSIVE` pour les arbres.
