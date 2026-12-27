---
mot: NULLABLE
titre: NULLABLE
niveau: 3
voir_aussi: ["NULL", "CONSTRAINT", "CHECK"]
docs:
  - titre: "Documentation PostgreSQL – information_schema.columns"
    url: https://www.postgresql.org/docs/current/infoschema-columns.html
defis:
  - affirmation: "Une colonne vide contient zéro ou une chaîne vide."
    reponse: faux
    explication: "Une colonne vide contient `NULL`, qui n'est ni zéro ni `''`."
    phrase: "Une colonne vide contient `NULL`, qui n'est ni zéro ni `''`."
  - affirmation: "Une colonne `NOT NULL` refuse la valeur `NULL`."
    reponse: vrai
    explication: "La contrainte `NOT NULL` est vérifiée à chaque écriture."
    phrase: "Une colonne `NOT NULL` refuse la valeur `NULL`."
---

## Définition

Une colonne **nullable** accepte la valeur **`NULL`**, qui signifie « absence de valeur ». Dans `information_schema.columns`, la colonne `is_nullable` indique si la colonne l'accepte.

## Analogie

Une case « date de naissance » laissée vide : ce n'est pas la date zéro, c'est l'absence de date.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
-- Colonnes acceptant NULL (SQLite)
SELECT name FROM pragma_table_info('client') WHERE "notnull" = 0;  -- ville
```

## Pièges courants

- Écrire `WHERE ville = NULL` : une comparaison avec `NULL` ne renvoie jamais vrai ; il faut `IS NULL`.
- Croire qu'une colonne vide vaut zéro ou `''` : elle contient `NULL`.

## À retenir

- Une colonne vide contient `NULL`, qui n'est ni zéro ni `''`.
- Une colonne `NOT NULL` refuse la valeur `NULL`.
- `NULL` = absence de valeur.
- Tester avec `IS NULL` / `IS NOT NULL`.
