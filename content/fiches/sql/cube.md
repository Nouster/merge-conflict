---
mot: CUBE
titre: CUBE
niveau: 2
voir_aussi: [ROLLUP, GROUP, AGGREGATE]
docs:
  - titre: Documentation PostgreSQL – Ensembles de regroupement
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-GROUPING-SETS
defis:
  - affirmation: "`CUBE` ne calcule que le total général."
    reponse: faux
    explication: "Il calcule toutes les combinaisons des colonnes indiquées."
    phrase: "Regroupement qui calcule les sous-totaux de toutes les combinaisons."
  - affirmation: "Avec deux colonnes, `CUBE` produit quatre niveaux de regroupement."
    reponse: vrai
    explication: "Il y a les deux colonnes, chacune seule, et le total."
    phrase: "Avec 2 colonnes, il produit 4 combinaisons."
---

## Définition

**`CUBE`** est une option de `GROUP BY` qui calcule les sous-totaux de toutes les combinaisons de colonnes, plus le total général. Avec *n* colonnes, il produit 2 puissance *n* regroupements.

## Analogie

C'est un tableau de ventes où l'on lit les totaux par ville, par produit, par ville et produit, et au final. On peut regarder le chiffre sous chaque angle. L'analogie ne montre pas le volume de lignes que cela produit.

## En pratique

```text
-- PostgreSQL et Oracle (SQLite ne l'accepte pas)
SELECT ville, produit, SUM(montant) AS total
FROM vente
GROUP BY CUBE (ville, produit);
-- lignes : une par (ville, produit), une par ville,
-- une par produit, et une ligne pour le total général
```

## Pièges courants

- Croire que `CUBE` ne sert qu'au total général : il ajoute tous les sous-totaux.
- Utiliser `CUBE` sur beaucoup de colonnes : le nombre de lignes explose.

## À retenir

- `CUBE` = toutes les combinaisons de sous-totaux.
- Avec 2 colonnes, il produit 4 combinaisons.
- `ROLLUP` en fait moins, en suivant une hiérarchie.
- Regroupement qui calcule les sous-totaux de toutes les combinaisons.
