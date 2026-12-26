---
mot: AGGREGATE
titre: AGGREGATE
niveau: 1
voir_aussi: ["SUM", "COUNT", "GROUP", "HAVING"]
docs:
  - titre: "Documentation PostgreSQL – Fonctions d’agrégat"
    url: https://www.postgresql.org/docs/current/functions-aggregate.html
defis:
  - affirmation: "`SUM` peut figurer à côté d’une colonne simple sans `GROUP BY` dans PostgreSQL."
    reponse: faux
    explication: "PostgreSQL refuse : chaque colonne simple doit être regroupée."
    phrase: "Mettre une colonne simple dans le `SELECT` sans la grouper : erreur dans PostgreSQL, valeur arbitraire dans SQLite."
  - affirmation: "`COUNT(colonne)` ignore les lignes où la colonne vaut NULL."
    reponse: vrai
    explication: "Seul `COUNT(*)` compte toutes les lignes."
    phrase: "Un agrégat réduit plusieurs lignes à une valeur."
---

## Définition

Un **agrégat** prend un ensemble de lignes et renvoie une seule valeur : `SUM`, `COUNT`, `AVG`, `MIN`, `MAX`. Combiné à `GROUP BY`, il donne une valeur par groupe.

## Analogie

Un commerçant qui fait ses comptes du mois : il additionne tous les tickets de caisse pour obtenir un total unique.

## En pratique

```sql
CREATE TABLE vente (produit TEXT, montant INTEGER);
INSERT INTO vente VALUES ('pain', 3), ('pain', 2), ('lait', 4);

-- Un total par produit
SELECT produit, SUM(montant) AS total
FROM vente
GROUP BY produit;
```

## Pièges courants

- Mettre une colonne simple dans le `SELECT` sans la grouper : erreur dans PostgreSQL, valeur arbitraire dans SQLite.
- Mettre un agrégat dans le `WHERE` : le filtre se fait avec `HAVING` après le regroupement.

## À retenir

- Un agrégat réduit plusieurs lignes à une valeur.
- `GROUP BY` donne une valeur par groupe.
- `COUNT(*)` compte les lignes ; `COUNT(colonne)` ignore les NULL.
