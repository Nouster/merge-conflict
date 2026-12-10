---
mot: COMPARAISON
titre: Opérateurs de comparaison
niveau: 1
voir_aussi: [PREDICAT, WHERE, BETWEEN, TYPE]
docs:
  - titre: Documentation SQLite – Opérateurs
    url: https://www.sqlite.org/lang_expr.html#binaryops
defis:
  - affirmation: "`prix = NULL` trouve les produits sans prix."
    reponse: faux
    explication: "Une comparaison avec `NULL` n'est jamais vraie : on écrit `prix IS NULL`."
    phrase: "Comparer avec `= NULL` : il faut `IS NULL`."
  - affirmation: "`<>` et `!=` veulent tous deux dire « différent de »."
    reponse: vrai
    explication: "`<>` est la forme de la norme SQL."
    phrase: "`<>` et `!=` veulent dire « différent de »."
---

## Définition

Les **opérateurs de comparaison** confrontent deux valeurs : **`=`**, **`<>`** (ou `!=`), **`<`**, **`>`**, **`<=`**, **`>=`**. Le résultat est vrai, faux ou inconnu.

## Analogie

Une balance : elle dit si un côté pèse plus, moins ou autant que l'autre.

## En pratique

```sql
CREATE TABLE produit (nom TEXT, prix REAL);
INSERT INTO produit VALUES ('Stylo', 2), ('Sac', 35), ('Mystère', NULL);
SELECT nom FROM produit WHERE prix >= 2;      -- Stylo, Sac
SELECT nom FROM produit WHERE prix <> 2;      -- Sac
SELECT nom FROM produit WHERE prix IS NULL;   -- Mystère
```

## Pièges courants

- Comparer avec `= NULL` : il faut `IS NULL`.
- Comparer un nombre rangé en texte : `'10' < '9'` est vrai, car le texte se compare caractère par caractère.

## À retenir

- `=`, `<>`, `<`, `>`, `<=`, `>=` comparent deux valeurs.
- `<>` et `!=` veulent dire « différent de ».
