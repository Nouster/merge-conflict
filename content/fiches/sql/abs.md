---
mot: ABS
titre: ABS
niveau: 2
voir_aussi: [CEIL, FLOOR]
docs:
  - titre: Documentation SQLite – fonctions de base
    url: https://www.sqlite.org/lang_corefunc.html
defis:
  - affirmation: "« `ABS(-5)` renvoie `-5`. »"
    reponse: faux
    explication: "ABS renvoie la valeur sans son signe, donc 5."
    phrase: "`ABS(-5)` renvoie `5`, jamais une valeur négative."
  - affirmation: "« `ABS(NULL)` renvoie `NULL`. »"
    reponse: vrai
    explication: "Une valeur inconnue reste inconnue, même après ABS."
    phrase: "`ABS(NULL)` renvoie `NULL` : une valeur inconnue reste inconnue."
---

## Définition

**`ABS(x)`** renvoie la **valeur absolue** de `x`, c'est-à-dire ce nombre sans son signe. Elle sert à mesurer un écart, quel qu'en soit le sens.

## Analogie

Une distance se compte toujours en positif : reculer de 5 mètres ou avancer de 5 mètres, c'est parcourir 5 mètres.

## En pratique

```sql
SELECT ABS(-7) AS a, ABS(7) AS b, ABS(NULL) AS c;  -- 7, 7 et NULL
```

## Pièges courants

- `ABS(-5)` renvoie `5`, jamais une valeur négative. La colonne d'origine ne change pas.
- Croire que `ABS(NULL)` donne `0` : il donne `NULL`.

## À retenir

- `ABS(x)` renvoie toujours un nombre positif ou nul.
- `ABS(NULL)` renvoie `NULL` : une valeur inconnue reste inconnue.
- Pour un écart, `ABS(a - b)` mesure la distance entre deux valeurs.
