---
mot: BTREE
titre: B-tree
niveau: 3
voir_aussi: [INDEX, TRI, SCAN]
docs:
  - titre: Wikipédia – Arbre B
    url: https://fr.wikipedia.org/wiki/Arbre_B
defis:
  - affirmation: "Un B-tree ne sert que pour les recherches d'égalité."
    reponse: faux
    explication: "Il est trié : il sert aussi pour `<`, `>`, `BETWEEN` et `ORDER BY`."
    phrase: "Un B-tree étant trié, il sert aussi aux intervalles et à `ORDER BY`."
  - affirmation: "Un B-tree trouve une valeur parmi des millions en quelques lectures."
    reponse: vrai
    explication: "Sa hauteur reste faible."
    phrase: "Un B-tree trouve une valeur en quelques lectures."
---

## Définition

Un **B-tree** (arbre B) est un arbre **équilibré** qui range des clés **triées**. C'est la structure des tables et des index de SQLite et de la plupart des bases : quelques sauts suffisent pour trouver une clé.

## Analogie

Le rangement d'une grande bibliothèque : étage, rayon, étagère, puis le livre. Quatre étapes, même pour des millions de livres.

## En pratique

```sql
CREATE TABLE produit (id INTEGER PRIMARY KEY, prix REAL);
CREATE INDEX idx_prix ON produit(prix);   -- un B-tree trié par prix
EXPLAIN QUERY PLAN SELECT id FROM produit WHERE prix BETWEEN 10 AND 20;   -- SEARCH : intervalle
```

## Pièges courants

- Croire qu'un index ne sert qu'aux égalités : il sert aussi aux intervalles et aux tris.
- Indexer une colonne qu'on transforme toujours (`lower(email)`) : il faut un index sur l'expression.

## À retenir

- Un B-tree trouve une valeur en quelques lectures.
- Un B-tree étant trié, il sert aussi aux intervalles et à `ORDER BY`.
