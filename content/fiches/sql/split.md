---
mot: SPLIT
titre: SPLIT
niveau: 2
voir_aussi: [SUBSTR, SEPARATOR, STRING]
docs:
  - titre: Documentation PostgreSQL – Fonctions de chaîne
    url: https://www.postgresql.org/docs/current/functions-string.html
defis:
  - affirmation: "`SPLIT` est une fonction standard du SQL."
    reponse: faux
    explication: "Elle n'est pas standard : chaque base a la sienne, ou n'en a pas."
    phrase: "Stocker plusieurs valeurs dans une colonne séparée par des virgules : on ne peut pas les filtrer proprement, il faut une table de liaison."
  - affirmation: "Le découpage dépend de la base."
    reponse: vrai
    explication: "Le nom et la syntaxe de la fonction changent selon le moteur."
    phrase: "Le découpage dépend de la base."
---

## Définition

**Découper** un texte selon un séparateur (virgule, point-virgule, espace) n'a pas de fonction commune : PostgreSQL a `split_part` et `string_to_array`, SQL Server a `STRING_SPLIT`, et SQLite demande une requête récursive.

## Analogie

Couper une phrase en mots aux espaces.

## En pratique

```text
-- PostgreSQL
SELECT split_part('rouge,vert,bleu', ',', 2);  -- vert
-- SQL Server (compatibilité 130 et plus)
SELECT value FROM STRING_SPLIT('rouge,vert,bleu', ',');
```

## Pièges courants

- Croire qu'une fonction de découpage existe partout : son nom et sa syntaxe changent d'une base à l'autre.
- Stocker plusieurs valeurs dans une colonne séparée par des virgules : on ne peut pas les filtrer proprement, il faut une table de liaison.

## À retenir

- Le découpage dépend de la base.
- Une liste dans une colonne se normalise en lignes.
