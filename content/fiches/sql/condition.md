---
mot: CONDITION
titre: CONDITION
niveau: 1
voir_aussi: [PREDICATE, WHERE, "NULL"]
docs:
  - titre: Documentation SQLite – Expressions
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "Une ligne avec `NULL` dans la colonne testée est gardée par `WHERE stock <= 0`."
    reponse: faux
    explication: "NULL n'est ni vrai ni faux : la condition n'est pas vraie, donc la ligne est écartée."
    phrase: "Croire que `stock <= 0` attrape les lignes où `stock` est vide : `NULL` n'est pas `<= 0`."
  - affirmation: "Une ligne n'est gardée par `WHERE` que si la condition est vraie."
    reponse: vrai
    explication: "Faux et inconnu font tous deux écarter la ligne."
    phrase: "Une ligne est gardée seulement si la condition est vraie."
---

## Définition

Une **condition** est un test qui répond vrai, faux ou inconnu. Après `WHERE`, `HAVING` ou `CASE WHEN`, une ligne n'est gardée que si la condition est **vraie**.

## Analogie

Un videur de boîte de nuit : seuls ceux qui remplissent la condition entrent. Un nom absent de la liste ne rentre pas, même si on lui dit « pas interdit ».

## En pratique

```sql
CREATE TABLE produit (nom TEXT, prix REAL, stock INTEGER);
INSERT INTO produit VALUES ('Clavier', 25.0, 0), ('Souris', 12.5, 8), ('Écran', 150.0, NULL);

-- seule « Souris » répond vrai aux deux conditions
SELECT nom FROM produit WHERE prix < 100 AND stock > 0;
```

## Pièges courants

- Croire que `stock <= 0` attrape les lignes où `stock` est vide : `NULL` n'est pas `<= 0`.
- Écrire `WHERE stock = NULL` : ce test ne renvoie jamais vrai. Il faut `IS NULL`.

## À retenir

- Une ligne est gardée seulement si la condition est vraie.
- `NULL` ne vaut ni vrai ni faux.
- Pour tester l'absence de valeur, utiliser `IS NULL`.
