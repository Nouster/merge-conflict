---
mot: NULLIF
titre: NULLIF
niveau: 2
voir_aussi: ["NULL", CASE, AVG]
docs:
  - titre: Documentation SQLite – Fonctions de base
    url: https://www.sqlite.org/lang_corefunc.html#nullif
defis:
  - affirmation: "`NULLIF(a, b)` renvoie `b` quand `a` est `NULL`."
    reponse: faux
    explication: "Ça, c'est `COALESCE` ; `NULLIF` renvoie `NULL` quand `a = b`."
    phrase: "La confondre avec `COALESCE`, qui fait l'inverse."
  - affirmation: "`total / NULLIF(nb, 0)` évite une division par zéro."
    reponse: vrai
    explication: "Le résultat devient `NULL` au lieu d'une erreur."
    phrase: "`total / NULLIF(nb, 0)` évite une division par zéro."
---

## Définition

**`NULLIF(a, b)`** renvoie **`NULL` si `a = b`**, sinon `a`. Elle transforme une valeur « vide » de fait (0, chaîne vide) en vraie absence.

## Analogie

Barrer une case « 0 » mal remplie pour qu'elle compte comme non répondue.

## En pratique

```sql
CREATE TABLE stat (total REAL, nb INTEGER);
INSERT INTO stat VALUES (100, 4), (50, 0);
SELECT total / NULLIF(nb, 0) FROM stat;   -- 25.0 puis NULL
SELECT NULLIF('', '');                     -- NULL
```

## Pièges courants

- La confondre avec `COALESCE`, qui fait l'inverse.
- L'utiliser pour cacher une donnée fausse au lieu de la corriger.

## À retenir

- `NULLIF(a, b)` renvoie `NULL` quand `a = b`.
- `total / NULLIF(nb, 0)` évite une division par zéro.
