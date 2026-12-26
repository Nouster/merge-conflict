---
mot: WILDCARD
titre: WILDCARD
niveau: 1
voir_aussi: [LIKE, PATTERN, ECHAPPEMENT]
docs:
  - titre: Documentation SQLite – Expressions (LIKE)
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "Le joker `_` remplace une suite quelconque de caractères."
    reponse: faux
    explication: "`_` remplace un seul caractère ; `%` remplace une suite."
    phrase: "`%` remplace une suite, `_` un seul caractère."
  - affirmation: "Le joker `%` remplace aussi une suite vide."
    reponse: vrai
    explication: "`'Sty%'` trouve aussi « Sty » tout seul."
    phrase: "Un joker en tête ralentit la recherche."
---

## Définition

Un **joker** (*wildcard*) est un caractère spécial qui remplace d'autres caractères dans un motif. Avec `LIKE`, `%` remplace une suite quelconque de caractères, y compris vide, et `_` remplace un seul caractère.

## Analogie

C'est un ticket de loto : on coche des cases libres pour dire « n'importe quel chiffre ici ».

## En pratique

```sql
CREATE TABLE produit (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO produit (nom) VALUES ('Stylo bleu'), ('Stylet'), ('Cahier');

SELECT nom
FROM produit
WHERE nom LIKE 'Sty%';
```

## Pièges courants

- Croire que `LIKE` ignore toujours la casse : SQLite l'ignore pour l'ASCII, PostgreSQL non.
- Placer un joker en tête (`'%ylo'`) : la recherche ne peut pas utiliser d'index et devient lente sur de grandes tables.

## À retenir

- `%` remplace une suite, `_` un seul caractère.
- `LIKE` applique le motif.
- Un joker en tête ralentit la recherche.
