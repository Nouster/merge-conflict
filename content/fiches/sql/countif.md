---
mot: COUNTIF
titre: COUNTIF
niveau: 2
voir_aussi: [COUNT, CASE, FILTER]
docs:
  - titre: Documentation BigQuery – fonctions d'agrégation
    url: https://cloud.google.com/bigquery/docs/reference/standard-sql/aggregate_functions
defis:
  - affirmation: "« `COUNTIF` existe dans PostgreSQL comme dans BigQuery. »"
    reponse: faux
    explication: "PostgreSQL ne l'a pas : il faut FILTER ou CASE."
    phrase: "`COUNTIF` n'existe pas dans PostgreSQL : on utilise `FILTER` ou `CASE`."
  - affirmation: "« Une condition `NULL` n'est pas comptée par `COUNTIF`. »"
    reponse: vrai
    explication: "Une condition inconnue n'est pas vraie, donc la ligne n'est pas comptée."
    phrase: "Une condition `NULL` n'est pas comptée : seules les lignes où elle est vraie le sont."
---

## Définition

**`COUNTIF(condition)`** est une fonction d'agrégation de **BigQuery** : elle compte les lignes pour lesquelles la condition est vraie. Elle ne compte ni les lignes fausses ni les `NULL`.

## Analogie

Compter les clients qui ont payé sur une liste : on ne compte que les cases cochées.

## En pratique

```text
-- BigQuery
SELECT COUNTIF(montant > 100) AS grosses_commandes
FROM commandes;
```

## Pièges courants

- `COUNTIF` n'existe pas dans PostgreSQL : on utilise `FILTER` ou `CASE`.
- Ne pas confondre avec `COUNT(*)`, qui compte toutes les lignes sans condition.

## À retenir

- `COUNTIF(condition)` compte les lignes où la condition est vraie ; seul BigQuery l'a.
- Une condition `NULL` n'est pas comptée : seules les lignes où elle est vraie le sont.
- Version portable : `SUM(CASE WHEN montant > 100 THEN 1 ELSE 0 END)`.
