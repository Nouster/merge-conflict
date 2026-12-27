---
mot: SIGN
titre: SIGN
niveau: 2
voir_aussi: [ABS, CEIL]
docs:
  - titre: Documentation SQLite – Fonctions mathématiques
    url: https://www.sqlite.org/lang_mathfunc.html
defis:
  - affirmation: "`SIGN(-7)` vaut `7`."
    reponse: faux
    explication: "Il vaut `-1` : `7` est la valeur absolue, donnée par `ABS`."
    phrase: "Confondre `SIGN` et `ABS` : `ABS` garde la valeur sans signe, `SIGN` ne garde que le signe."
  - affirmation: "`SIGN(x)` vaut -1, 0 ou 1."
    reponse: vrai
    explication: "C'est le signe de `x`, codé en trois valeurs."
    phrase: "`SIGN(x)` vaut -1, 0 ou 1."
---

## Définition

**`SIGN(x)`** renvoie `-1` si `x` est négatif, `0` s'il vaut zéro, et `1` s'il est positif. SQLite ne l'a que dans les versions récentes compilées avec les fonctions mathématiques.

## Analogie

Un thermomètre qui ne dirait que : froid, neutre ou chaud.

## En pratique

```text
-- PostgreSQL
SELECT SIGN(-7), SIGN(0), SIGN(3.5);  -- -1, 0, 1
```

## Pièges courants

- `SIGN(0)` vaut `0`, pas `1` : zéro n'est ni positif ni négatif.
- Confondre `SIGN` et `ABS` : `ABS` garde la valeur sans signe, `SIGN` ne garde que le signe.

## À retenir

- `SIGN(x)` vaut -1, 0 ou 1.
- `ABS` donne la valeur absolue, `SIGN` le signe.
