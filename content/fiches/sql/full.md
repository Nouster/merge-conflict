---
mot: FULL
titre: FULL JOIN
niveau: 2
voir_aussi: [LEFT, RIGHT, OUTER]
docs:
  - titre: Documentation SQLite – SELECT (jointures)
    url: https://www.sqlite.org/lang_select.html#strange_join_names
defis:
  - affirmation: "`FULL JOIN` ne garde que les lignes appariées."
    reponse: faux
    explication: "Ça, c'est `INNER JOIN` ; `FULL` garde tout, appariées ou non."
    phrase: "`FULL JOIN` garde toutes les lignes des deux tables."
  - affirmation: "Après un `FULL JOIN`, les deux côtés peuvent contenir des `NULL`."
    reponse: vrai
    explication: "Chaque ligne sans partenaire a l'autre côté vide."
    phrase: "Les deux côtés peuvent contenir des `NULL`."
---

## Définition

**`FULL OUTER JOIN`** garde **toutes les lignes des deux tables** : appariées quand c'est possible, sinon avec des `NULL` de l'autre côté.

## Analogie

Comparer deux listes d'invités : ceux présents sur les deux, ceux d'une seule liste, personne n'est oublié.

## En pratique

```sql
CREATE TABLE stock (produit TEXT, qte INTEGER);
CREATE TABLE catalogue (produit TEXT, prix REAL);
INSERT INTO stock VALUES ('stylo', 10), ('gomme', 3);
INSERT INTO catalogue VALUES ('stylo', 2), ('règle', 4);
SELECT s.produit, s.qte, c.produit, c.prix
FROM stock s FULL OUTER JOIN catalogue c ON c.produit = s.produit;
-- stylo/stylo, gomme/NULL, NULL/règle
```

## Pièges courants

- Filtrer ensuite avec `WHERE` sur un côté : les lignes sans partenaire disparaissent.
- S'en servir quand un `LEFT JOIN` suffit : le résultat est plus dur à lire.

## À retenir

- `FULL JOIN` garde toutes les lignes des deux tables.
- Les deux côtés peuvent contenir des `NULL`.
