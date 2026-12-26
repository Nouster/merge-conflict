---
mot: PATTERN
titre: PATTERN
niveau: 1
voir_aussi: [LIKE, WILDCARD, MATCH]
docs:
  - titre: Documentation SQLite – Expressions
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "Dans `LIKE`, le caractère `_` remplace une suite quelconque de caractères."
    reponse: faux
    explication: "`_` remplace un seul caractère ; `%` remplace une suite quelconque."
    phrase: "`%` pour une suite, `_` pour un caractère."
  - affirmation: "Un motif qui commence par `%` ne peut pas s'appuyer sur un index classique."
    reponse: vrai
    explication: "L'index trie les valeurs par le début : sans début fixe, il faut lire toute la colonne."
    phrase: "Mettre un `%` au début d'un motif sur une grande table : la lecture est complète, donc lente."
---

## Définition

Un **motif** (pattern) est un modèle de texte qui contient des caractères spéciaux, les **jokers**. Avec `LIKE`, `%` remplace une suite quelconque, et `_` un seul caractère.

## Analogie

Un avis de recherche : « quelqu'un dont le nom commence par Du… ». On ne connaît pas toute la suite, mais le modèle guide la recherche.

## En pratique

```sql
CREATE TABLE contact (email TEXT);
INSERT INTO contact VALUES ('ada@exemple.fr'), ('alan@test.com'), ('grace@exemple.org');

-- les adresses du domaine exemple, quelle que soit l'extension
SELECT email FROM contact WHERE email LIKE '%@exemple.%';
```

## Pièges courants

- Chercher un vrai `_` ou `%` dans un texte sans l'échapper (`ESCAPE`) : le motif les prend pour des jokers.
- Mettre un `%` au début d'un motif sur une grande table : la lecture est complète, donc lente.

## À retenir

- `%` pour une suite, `_` pour un caractère.
- Un motif sans joker en tête est plus rapide.
- Échapper les caractères spéciaux recherchés.
