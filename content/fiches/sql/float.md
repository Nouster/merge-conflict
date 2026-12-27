---
mot: FLOAT
titre: FLOAT
niveau: 1
voir_aussi: ["DECIMAL", "NUMERIC", "INTEGER"]
docs:
  - titre: "Documentation PostgreSQL – Types numériques"
    url: https://www.postgresql.org/docs/current/datatype-numeric.html
defis:
  - affirmation: "Un FLOAT stocke des nombres à virgule approchés."
    reponse: vrai
    explication: "Un flottant ne représente pas exactement 0,1."
    phrase: "FLOAT = nombre approché."
  - affirmation: "Les flottants conviennent pour stocker de l’argent."
    reponse: faux
    explication: "Les erreurs d’arrondi s’accumulent ; DECIMAL ou NUMERIC sont préférables."
    phrase: "Comparer deux flottants avec `=` : le résultat peut être faux."
---

## Définition

Un **flottant** (FLOAT, REAL, DOUBLE) stocke un nombre à virgule de façon approchée. Il est rapide et large, mais une valeur comme 0,1 n’est pas exacte en binaire.

## Analogie

Une règle graduée au millimètre près : on lit une mesure, mais elle n’est jamais exacte à la dernière décimale.

## En pratique

```sql
SELECT 0.1 + 0.2 = 0.3 AS egal;
-- renvoie 0 (faux) : comparer des flottants avec = est risqué
```

## Pièges courants

- Comparer deux flottants avec `=` : le résultat peut être faux.
- Stocker de l’argent en FLOAT : utiliser DECIMAL ou NUMERIC.

## À retenir

- FLOAT = nombre approché.
- Évite `=` entre flottants.
- Pour l’argent : DECIMAL ou NUMERIC.
