---
mot: NOT
titre: NOT
niveau: 1
voir_aussi: [WHERE, AND, LIKE, PREDICAT]
docs:
  - titre: Documentation SQLite – Expressions
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "`NOT (ville = 'Lyon')` garde aussi les lignes où la ville est `NULL`."
    reponse: faux
    explication: "Sur `NULL`, la condition reste inconnue : la ligne est écartée."
    phrase: "Oublier les `NULL` : `NOT` ne les fait pas revenir, il faut ajouter `OR ... IS NULL`."
  - affirmation: "`NOT` se combine avec `LIKE`, `BETWEEN` ou `IN`."
    reponse: vrai
    explication: "`NOT LIKE`, `NOT BETWEEN`, `NOT IN` existent."
    phrase: "`NOT` se combine avec `LIKE`, `BETWEEN` ou `IN`."
---

## Définition

**`NOT`** inverse une condition : ce qui était vrai devient faux et inversement. On l'écrit devant une condition (`NOT actif`) ou devant un opérateur (`NOT LIKE`, `NOT BETWEEN`).

## Analogie

Le « sauf » d'une liste de courses : tout le rayon, sauf les produits laitiers.

## En pratique

```sql
CREATE TABLE client (nom TEXT, ville TEXT);
INSERT INTO client VALUES ('Ada', 'Lyon'), ('Alan', 'Paris'), ('Grace', NULL);
SELECT nom FROM client WHERE NOT ville = 'Lyon';               -- Alan seulement
SELECT nom FROM client WHERE ville IS NULL OR ville <> 'Lyon'; -- Alan et Grace
```

## Pièges courants

- Oublier les `NULL` : `NOT` ne les fait pas revenir, il faut ajouter `OR ... IS NULL`.
- Empiler les négations : `NOT NOT` devient vite illisible.

## À retenir

- `NOT` inverse une condition.
- `NOT` se combine avec `LIKE`, `BETWEEN` ou `IN`.
