---
mot: LIKE
titre: LIKE
niveau: 1
voir_aussi: [JOKER, WHERE, NOT, APOSTROPHE]
docs:
  - titre: Documentation SQLite – L'opérateur LIKE
    url: https://www.sqlite.org/lang_expr.html#like
defis:
  - affirmation: "`LIKE 'Du'` trouve « Dupont »."
    reponse: faux
    explication: "Sans joker, `LIKE` compare le texte entier : il faut `'Du%'`."
    phrase: "Oublier le joker : `LIKE 'Du'` ne trouve que le texte exact « Du »."
  - affirmation: "`%` remplace zéro, un ou plusieurs caractères dans un motif `LIKE`."
    reponse: vrai
    explication: "`'Du%'` trouve « Du », « Dupont », « Durand »."
    phrase: "`%` remplace zéro, un ou plusieurs caractères dans un motif `LIKE`."
---

## Définition

**`LIKE`** compare un texte à un **motif**. Dans le motif, `%` remplace n'importe quelle suite de caractères et `_` un seul caractère.

## Analogie

Une recherche « commence par » dans un répertoire : on tape le début, on obtient toutes les suites possibles.

## En pratique

```sql
CREATE TABLE client (nom TEXT);
INSERT INTO client VALUES ('Dupont'), ('Durand'), ('Martin');
SELECT nom FROM client WHERE nom LIKE 'Du%';   -- Dupont, Durand
SELECT nom FROM client WHERE nom LIKE '%in';   -- Martin
SELECT nom FROM client WHERE nom LIKE 'D_r%';  -- Durand
```

## Pièges courants

- Oublier le joker : `LIKE 'Du'` ne trouve que le texte exact « Du ».
- Commencer le motif par `%` sur une grosse table : aucun index ne peut aider.

## À retenir

- `LIKE` compare un texte à un motif.
- `%` remplace zéro, un ou plusieurs caractères dans un motif `LIKE`.
