---
mot: GROUPING
titre: GROUPING
niveau: 2
voir_aussi: [GROUP, AGGREGATE, ROLLUP]
docs:
  - titre: Documentation SQLite – SELECT (GROUP BY)
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "`WHERE` peut filtrer un total calculé par `SUM`."
    reponse: faux
    explication: "`WHERE` agit avant le regroupement ; c'est `HAVING` qui filtre après."
    phrase: "Filtrer un groupe avec `WHERE` : il faut `HAVING`, car `WHERE` agit avant le regroupement."
  - affirmation: "Une ligne du résultat correspond à un groupe."
    reponse: vrai
    explication: "Chaque groupe donne une seule ligne après `GROUP BY`."
    phrase: "Une ligne du résultat correspond à un groupe."
---

## Définition

**`GROUP BY`** rassemble les lignes qui ont la même valeur dans les colonnes indiquées ; les fonctions d'agrégation calculent alors un résultat par groupe. Sans `GROUP BY`, `SUM` calcule un seul total sur toute la table.

## Analogie

Trier le courrier par boîte aux lettres, puis compter les lettres de chaque boîte.

## En pratique

```sql
CREATE TABLE vente (ville TEXT, montant REAL);
INSERT INTO vente VALUES ('Lyon', 10), ('Lyon', 25), ('Paris', 40);

SELECT ville, SUM(montant) AS total
FROM vente
GROUP BY ville;  -- une ligne par ville
```

## Pièges courants

- Filtrer un groupe avec `WHERE` : il faut `HAVING`, car `WHERE` agit avant le regroupement.
- Sélectionner une colonne absente du `GROUP BY` sans agrégat : SQLite accepte et choisit une valeur, PostgreSQL refuse.

## À retenir

- Une ligne du résultat correspond à un groupe.
- `WHERE` filtre avant le regroupement, `HAVING` après.
