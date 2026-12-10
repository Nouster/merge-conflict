---
mot: WINDOW
titre: WINDOW
niveau: 3
voir_aussi: [FENETRE, OVER, PARTITION]
docs:
  - titre: Documentation SQLite – Fonctions de fenêtre (WINDOW)
    url: https://www.sqlite.org/windowfunctions.html
defis:
  - affirmation: "`WINDOW` se place avant `WHERE`."
    reponse: faux
    explication: "Il se place après `HAVING` et avant `ORDER BY`."
    phrase: "`WINDOW` se place après `HAVING` et avant `ORDER BY`."
  - affirmation: "Une fenêtre nommée peut servir à plusieurs fonctions."
    reponse: vrai
    explication: "On ne répète pas `PARTITION BY ... ORDER BY ...`."
    phrase: "Une fenêtre nommée peut servir à plusieurs fonctions."
---

## Définition

La clause **`WINDOW`** donne un **nom** à une définition de fenêtre, pour la réutiliser dans plusieurs `OVER` sans la recopier.

## Analogie

Donner un nom à une recette de pâte pour s'en resservir dans trois gâteaux.

## En pratique

```sql
CREATE TABLE vente (ville TEXT, jour TEXT, montant REAL);
INSERT INTO vente VALUES ('Lyon', '2026-12-01', 10), ('Lyon', '2026-12-02', 20);
SELECT jour,
  SUM(montant) OVER w AS cumul,
  RANK() OVER w AS rang
FROM vente
WINDOW w AS (PARTITION BY ville ORDER BY jour);
```

## Pièges courants

- Recopier la même fenêtre dans chaque `OVER` : une faute de frappe crée deux fenêtres différentes.
- La placer au mauvais endroit dans la requête.

## À retenir

- Une fenêtre nommée peut servir à plusieurs fonctions.
- `WINDOW` se place après `HAVING` et avant `ORDER BY`.
