---
mot: INITCAP
titre: INITCAP
niveau: 2
voir_aussi: [UPPER, LOWER, TRIM]
docs:
  - titre: Documentation PostgreSQL – Fonctions de chaîne
    url: https://www.postgresql.org/docs/current/functions-string.html
defis:
  - affirmation: "`INITCAP` transforme tout le texte en majuscules."
    reponse: faux
    explication: "Elle ne met une majuscule qu'au début de chaque mot."
    phrase: "Met une majuscule au début de chaque mot."
  - affirmation: "`INITCAP('ada lovelace')` donne `Ada Lovelace`."
    reponse: vrai
    explication: "Les autres lettres passent en minuscules."
    phrase: "Les autres lettres passent en minuscules."
---

## Définition

**`INITCAP`** met une majuscule au début de chaque mot d'un texte. Les autres lettres passent en minuscules, ce qui sert à présenter des noms proprement.

## Analogie

C'est la mise en forme d'un titre de livre : chaque mot important commence par une majuscule. L'analogie ne dit pas comment la fonction traite les mots comme « l'ami » : elle met la majuscule après chaque espace.

## En pratique

```text
-- PostgreSQL et Oracle (MySQL et SQLite ne l'ont pas)
SELECT INITCAP('ada lovelace');   -- Ada Lovelace
SELECT INITCAP('SQL est FACILE'); -- Sql Est Facile
```

## Pièges courants

- Croire que `INITCAP` ne touche qu'à la première lettre : les autres passent en minuscules.
- Chercher `INITCAP` dans MySQL ou SQLite : il faut écrire la mise en forme autrement.

## À retenir

- `INITCAP` = une majuscule par mot, le reste en minuscules.
- Pratique pour l'affichage, pas pour comparer des textes.
- Met une majuscule au début de chaque mot.
- Les autres lettres passent en minuscules.
