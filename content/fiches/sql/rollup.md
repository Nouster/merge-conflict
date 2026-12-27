---
mot: ROLLUP
titre: ROLLUP
niveau: 2
voir_aussi: [CUBE, GROUP, SUBTOTAL]
docs:
  - titre: Documentation PostgreSQL – GROUPING SETS, CUBE et ROLLUP
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html
defis:
  - affirmation: "`ROLLUP` fonctionne tel quel dans SQLite."
    reponse: faux
    explication: "SQLite ne connaît pas `ROLLUP` ; il faut écrire des `UNION ALL`."
    phrase: "Espérer `ROLLUP` dans SQLite : la syntaxe n'existe pas, il faut des `UNION ALL`."
  - affirmation: "L'ordre des colonnes compte : il définit la hiérarchie."
    reponse: vrai
    explication: "Les sous-totaux remontent les colonnes dans l'ordre donné."
    phrase: "L'ordre des colonnes compte : il définit la hiérarchie."
---

## Définition

**`ROLLUP`** ajoute à un `GROUP BY` des lignes de sous-totaux, en remontant la hiérarchie des colonnes, puis une ligne de total général. Il existe dans PostgreSQL, Oracle et SQL Server ; MySQL utilise `WITH ROLLUP` et SQLite ne l'a pas.

## Analogie

Un relevé de comptes : les dépenses par poste, puis le total de chaque mois, puis le total de l'année.

## En pratique

```text
-- PostgreSQL
SELECT ville, categorie, SUM(montant)
FROM vente
GROUP BY ROLLUP (ville, categorie);
-- Lignes par ville et catégorie, sous-total par ville, puis total général
```

## Pièges courants

- Les lignes de total ont `NULL` dans la colonne regroupée : un vrai `NULL` peut s'y mélanger.
- Espérer `ROLLUP` dans SQLite : la syntaxe n'existe pas, il faut des `UNION ALL`.

## À retenir

- `ROLLUP` donne des sous-totaux hiérarchiques, puis un total.
- L'ordre des colonnes compte : il définit la hiérarchie.
