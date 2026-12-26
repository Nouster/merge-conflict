---
mot: CLAUSE
titre: CLAUSE
niveau: 1
voir_aussi: [WHERE, ORDER, GROUP, HAVING]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "Dans une requête `SELECT`, la clause `WHERE` peut être placée après `ORDER BY`."
    reponse: faux
    explication: "L'ordre des clauses est imposé par la syntaxe : écrire WHERE après ORDER BY est une erreur."
    phrase: "Ordre d'écriture : `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`."
  - affirmation: "`WHERE` filtre les lignes avant le regroupement fait par `GROUP BY`."
    reponse: vrai
    explication: "Le filtrage ligne à ligne se fait avant de grouper ; HAVING filtre après."
    phrase: "Mélanger l'ordre d'écriture et l'ordre logique : `WHERE` filtre avant le regroupement, `HAVING` après."
---

## Définition

Une **clause** est une partie d'une requête introduite par un mot-clé : `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`. Une requête est une suite de clauses, écrites dans un ordre précis.

## Analogie

Une recette : les ingrédients (`FROM`), l'étape de tri (`WHERE`), puis la présentation (`ORDER BY`). On ne sert pas le dessert avant la cuisson.

## En pratique

```sql
CREATE TABLE vente (ville TEXT, montant INTEGER);
INSERT INTO vente VALUES ('Lyon', 10), ('Lyon', 30), ('Paris', 5);

SELECT ville, SUM(montant) AS total  -- clause SELECT
FROM vente                            -- clause FROM
WHERE montant > 5                     -- clause WHERE
GROUP BY ville                        -- clause GROUP BY
HAVING SUM(montant) > 10              -- clause HAVING
ORDER BY ville;                       -- clause ORDER BY
```

## Pièges courants

- Mélanger l'ordre d'écriture et l'ordre logique : `WHERE` filtre avant le regroupement, `HAVING` après.
- Utiliser un alias de `SELECT` dans `WHERE` : la plupart des SGBD refusent, SQLite l'accepte en extension.

## À retenir

- Ordre d'écriture : `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`.
- Chaque clause a un rôle précis.
- Lire une requête clause par clause.
