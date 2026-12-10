---
mot: SUBSTR
titre: SUBSTR
niveau: 2
voir_aussi: [LENGTH, TRIM, REPLACE]
docs:
  - titre: Documentation SQLite – Fonctions de base
    url: https://www.sqlite.org/lang_corefunc.html#substr
defis:
  - affirmation: "En SQL, `SUBSTR('Lyon', 0, 2)` donne « Ly »."
    reponse: faux
    explication: "La première position vaut 1 : on écrit `SUBSTR('Lyon', 1, 2)`."
    phrase: "Compter à partir de 0 comme en Java : en SQL, on compte à partir de 1."
  - affirmation: "Sans longueur, `SUBSTR` va jusqu'au bout du texte."
    reponse: vrai
    explication: "`SUBSTR('69001', 3)` donne « 001 »."
    phrase: "Sans longueur, `SUBSTR` va jusqu'au bout du texte."
---

## Définition

**`SUBSTR(texte, début, longueur)`** extrait un morceau de texte. La **première position vaut 1**.

## Analogie

Découper une bande de papier : on dit où commencer et combien de centimètres garder.

## En pratique

```sql
SELECT SUBSTR('69001', 1, 2);   -- 69 : le département
SELECT SUBSTR('69001', 3);      -- 001
```

## Pièges courants

- Compter à partir de 0 comme en Java : en SQL, on compte à partir de 1.
- Découper un code dans chaque requête : une colonne à part serait plus simple.

## À retenir

- La première position vaut 1.
- Sans longueur, `SUBSTR` va jusqu'au bout du texte.
