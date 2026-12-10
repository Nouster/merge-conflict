---
mot: TRIM
titre: TRIM
niveau: 2
voir_aussi: [SUBSTR, REPLACE, UPPER]
docs:
  - titre: Documentation SQLite – Fonctions de base
    url: https://www.sqlite.org/lang_corefunc.html#trim
defis:
  - affirmation: "`TRIM` retire aussi les espaces au milieu du texte."
    reponse: faux
    explication: "Seulement au début et à la fin ; pour le milieu, `REPLACE`."
    phrase: "`TRIM` ne retire qu'au début et à la fin."
  - affirmation: "`'Lyon '` avec une espace finale n'est pas égal à `'Lyon'`."
    reponse: vrai
    explication: "D'où l'intérêt de nettoyer les saisies."
    phrase: "Comparer des saisies non nettoyées : `'Lyon '` avec une espace finale n'est pas égal à `'Lyon'`."
---

## Définition

**`TRIM(texte)`** retire les espaces au **début** et à la **fin** d'un texte. `LTRIM` et `RTRIM` ne nettoient qu'un côté.

## Analogie

Rogner les marges d'une photo : le centre ne bouge pas.

## En pratique

```sql
SELECT '[' || TRIM('  Ada  ') || ']';   -- [Ada]
SELECT TRIM('--Ada--', '-');            -- Ada : on peut choisir le caractère
```

## Pièges courants

- Comparer des saisies non nettoyées : `'Lyon '` avec une espace finale n'est pas égal à `'Lyon'`.
- Nettoyer à chaque lecture au lieu de nettoyer à l'enregistrement.

## À retenir

- `TRIM` ne retire qu'au début et à la fin.
- On nettoie de préférence à l'enregistrement.
