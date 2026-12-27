---
mot: POWER
titre: POWER
niveau: 2
voir_aussi: [ABS]
docs:
  - titre: Documentation PostgreSQL – fonctions mathématiques
    url: https://www.postgresql.org/docs/current/functions-math.html
defis:
  - affirmation: "POWER(2, 10) vaut 20."
    reponse: faux
    explication: "2 élevé à la puissance 10 vaut 1024 : 2 × 2 répété dix fois."
    phrase: "`POWER(2, 10)` vaut 1024"
  - affirmation: "POWER(base, exposant) élève la base à la puissance donnée."
    reponse: vrai
    explication: "Le premier argument est la base, le second l'exposant."
    phrase: "`POWER(base, exposant)` élève la base à la puissance donnée."
---

## Définition

**`POWER(base, exposant)`** élève un nombre à une puissance : `POWER(2, 10)` vaut 1024. La fonction existe dans PostgreSQL et MySQL ; SQLite ne la propose pas dans toutes ses versions.

## Analogie

Plier une feuille de papier : chaque pli double l'épaisseur. Deux plis donnent quatre couches, dix plis donnent 1024.

## En pratique

```text
-- PostgreSQL
SELECT POWER(2, 10);   -- 1024
SELECT POWER(10, 3);   -- 1000
```

## Pièges courants

- Écrire `2^10` en croyant à une puissance partout : dans MySQL, `^` n'est pas une puissance.
- Croire que `POWER` renvoie un entier : dans PostgreSQL, le résultat est un nombre à virgule flottante.

## À retenir

- `POWER(base, exposant)` élève la base à la puissance donnée.
- Le premier argument est la base, le second l'exposant.
- `POWER(x, 2)` donne le carré de x.
