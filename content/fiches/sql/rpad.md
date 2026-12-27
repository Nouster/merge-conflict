---
mot: RPAD
titre: RPAD
niveau: 2
voir_aussi: [REPEAT, LENGTH, CONCAT]
docs:
  - titre: Documentation PostgreSQL – fonctions de chaînes
    url: https://www.postgresql.org/docs/current/functions-string.html
defis:
  - affirmation: "« `RPAD` complète un texte par la gauche. »"
    reponse: faux
    explication: "RPAD ajoute à droite ; LPAD ajoute à gauche."
    phrase: "`RPAD` complète un texte par la droite, `LPAD` par la gauche."
  - affirmation: "« `RPAD('ab', 5, '.')` renvoie `ab...`. »"
    reponse: vrai
    explication: "Le texte est complété à droite jusqu'à 5 caractères."
    phrase: "`RPAD('ab', 5, '.')` renvoie `ab...`."
---

## Définition

**`RPAD(texte, longueur, motif)`** complète `texte` à droite avec `motif` jusqu'à atteindre `longueur` caractères. Elle sert à aligner des colonnes de texte.

## Analogie

Écrire un nom sur une ligne de formulaire et remplir le reste jusqu'au bord avec des points.

## En pratique

```text
-- PostgreSQL, MySQL
SELECT RPAD('ab', 5, '.');  -- ab...
```

## Pièges courants

- Si le texte est déjà plus long que la longueur demandée, `RPAD` le coupe.
- SQLite et SQL Server n'ont pas `RPAD`.

## À retenir

- `RPAD('ab', 5, '.')` renvoie `ab...`.
- `RPAD` complète un texte par la droite, `LPAD` par la gauche.
- `LPAD` est utile pour aligner des nombres à droite.
