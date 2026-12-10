---
mot: AND
titre: AND
niveau: 1
voir_aussi: [WHERE, NOT, BETWEEN, PREDICAT]
docs:
  - titre: Documentation SQLite – Expressions
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "`AND` est évalué après `OR` quand on mélange les deux."
    reponse: faux
    explication: "C'est l'inverse : `AND` passe avant `OR`, comme la multiplication avant l'addition."
    phrase: "Mélanger `AND` et `OR` sans parenthèses : `AND` est évalué en premier."
  - affirmation: "Avec `AND`, une ligne n'est gardée que si toutes les conditions sont vraies."
    reponse: vrai
    explication: "Une seule fausse suffit à l'écarter."
    phrase: "Avec `AND`, une ligne n'est gardée que si toutes les conditions sont vraies."
---

## Définition

**`AND`** relie deux conditions dans un `WHERE` : la ligne est gardée seulement si **les deux** sont vraies. On peut en enchaîner autant qu'on veut.

## Analogie

Un videur qui exige à la fois une pièce d'identité **et** une invitation : il en manque une, on reste dehors.

## En pratique

```sql
CREATE TABLE produit (nom TEXT, prix REAL, stock INTEGER);
INSERT INTO produit VALUES ('Stylo', 2, 10), ('Sac', 35, 0), ('Livre', 18, 4);
SELECT nom FROM produit
WHERE prix > 10 AND stock > 0;   -- Livre : cher ET disponible
```

## Pièges courants

- Mélanger `AND` et `OR` sans parenthèses : `AND` est évalué en premier.
- Écrire `prix > 10 AND < 50` : il faut répéter la colonne, `prix > 10 AND prix < 50`.

## À retenir

- Avec `AND`, une ligne n'est gardée que si toutes les conditions sont vraies.
- Des parenthèses rendent les conditions mélangées lisibles.
