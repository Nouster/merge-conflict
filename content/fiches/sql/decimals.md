---
mot: DECIMALS
titre: DECIMALS
niveau: 1
voir_aussi: [NUMERIC, ROUND, TYPE]
docs:
  - titre: Documentation SQLite – Fonctions de base
    url: https://www.sqlite.org/lang_corefunc.html
defis:
  - affirmation: "Dans SQLite, `NUMERIC(10, 2)` arrondit toujours à 2 décimales à l'insertion."
    reponse: faux
    explication: "SQLite ignore la précision et l'échelle : il faut ROUND pour arrondir."
    phrase: "Croire que `NUMERIC(10, 2)` arrondit tout seul dans SQLite : la valeur reste `19.999`."
  - affirmation: "`ROUND(x, 2)` ne garde que deux décimales dans le résultat."
    reponse: vrai
    explication: "La fonction arrondit la valeur à deux chiffres après la virgule."
    phrase: "`ROUND(valeur, n)` arrondit à `n` décimales."
---

## Définition

Les **décimales** sont les chiffres placés après la virgule. Pour un montant, leur nombre compte : deux pour des euros et des centimes.

## Analogie

C'est la monnaie rendue au centime près : on n'arrondit pas à l'œil, on applique une règle précise.

## En pratique

```sql
CREATE TABLE facture (id INTEGER PRIMARY KEY, montant NUMERIC(10, 2));
INSERT INTO facture (id, montant) VALUES (1, 19.999);

SELECT montant, ROUND(montant, 2) AS arrondi
FROM facture;
```

## Pièges courants

- Croire que `NUMERIC(10, 2)` arrondit tout seul dans SQLite : la valeur reste `19.999`.
- Stocker un prix en `REAL` : les erreurs d'arrondi du flottant peuvent apparaître.

## À retenir

- Les décimales sont les chiffres après la virgule.
- `ROUND(valeur, n)` arrondit à `n` décimales.
- Pour les montants, préférer un type exact comme `NUMERIC`.
