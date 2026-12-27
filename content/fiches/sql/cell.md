---
mot: CELL
titre: CELL
niveau: 1
voir_aussi: ["NULL", "TUPLE", "TABLE"]
docs:
  - titre: "Documentation PostgreSQL – Tutoriel"
    url: https://www.postgresql.org/docs/current/tutorial.html
defis:
  - affirmation: "Une cellule vide contient toujours la valeur 0."
    reponse: faux
    explication: "Une cellule sans valeur est NULL, pas 0."
    phrase: "Croire qu’une cellule vide vaut 0 : c’est NULL."
  - affirmation: "Une cellule est la valeur à l’intersection d’une ligne et d’une colonne."
    reponse: vrai
    explication: "C’est la définition de la cellule."
    phrase: "Une cellule = une ligne × une colonne."
---

## Définition

Une **cellule** est la valeur d’une ligne pour une colonne donnée. Le mot vient des tableurs ; en SQL, on parle plutôt de valeur de colonne.

## Analogie

Une case d’un tableau de présence : elle est cochée, ou elle reste vide si l’information manque.

## En pratique

```sql
CREATE TABLE stock (produit TEXT, quantite INTEGER);
INSERT INTO stock VALUES ('pain', 12), ('lait', NULL);

-- La cellule de « lait » vaut NULL, pas 0
SELECT quantite FROM stock WHERE produit = 'lait';
```

## Pièges courants

- Croire qu’une cellule vide vaut 0 : c’est NULL.
- Appliquer aux cellules SQL les formules d’un tableur : SQL ne calcule pas à la place des cellules.

## À retenir

- Une cellule = une ligne × une colonne.
- Une cellule peut être NULL.
- Tester NULL avec `IS NULL`.
