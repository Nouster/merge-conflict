---
mot: LITERAL
titre: LITERAL
niveau: 2
voir_aussi: [CAST, COMPARISON, PARAMETER]
docs:
  - titre: Documentation SQLite – Expressions
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "`'nom'` désigne la colonne `nom`."
    reponse: faux
    explication: "Entre apostrophes, c'est du texte littéral, pas une colonne."
    phrase: "Confondre `'nom'` (texte) et `nom` (colonne) : avec des guillemets simples, on écrit une valeur, pas une colonne."
  - affirmation: "Un littéral est une valeur écrite en dur dans la requête."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "Un littéral est une valeur écrite en dur."
---

## Définition

Un **littéral** est une valeur écrite directement dans la requête, comme `'Lyon'`, `42` ou `3.5`. Il s'oppose au nom d'une colonne, qui va chercher une valeur différente dans chaque ligne.

## Analogie

Dire « quinze » au lieu de regarder le tableau d'affichage : la valeur est dite, pas cherchée.

## En pratique

```sql
CREATE TABLE produit (nom TEXT, prix REAL);
INSERT INTO produit VALUES ('Stylo', 2), ('Sac', 35);

SELECT nom, 'en stock' AS etat, prix * 1.2 AS prix_ttc  -- 'en stock' et 1.2 sont des littéraux
FROM produit
WHERE prix > 10;
```

## Pièges courants

- Confondre `'nom'` (texte) et `nom` (colonne) : avec des guillemets simples, on écrit une valeur, pas une colonne.
- Utiliser des guillemets doubles : PostgreSQL y voit un nom de colonne, MySQL y voit du texte par défaut.

## À retenir

- Un littéral est une valeur écrite en dur.
- Le texte se met entre apostrophes simples.
