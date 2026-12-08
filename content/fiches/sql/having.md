---
mot: HAVING
titre: HAVING
niveau: 2
voir_aussi: [AGREGAT, WHERE, TRI]
docs:
  - titre: Documentation PostgreSQL – Table Expressions (WHERE, GROUP BY, HAVING)
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html
defis:
  - affirmation: "On peut mettre un agrégat comme `COUNT(*) > 5` dans le `WHERE`."
    reponse: faux
    explication: "Erreur : il va dans `HAVING`."
    phrase: "Mettre un agrégat dans `WHERE` : erreur."
  - affirmation: "`WHERE` filtre avant le regroupement, `HAVING` après."
    reponse: vrai
    explication: "Filtrer le plus tôt possible."
    phrase: "`WHERE` avant, `HAVING` après le regroupement."
---

## Définition

**`HAVING`** filtre les **groupes** formés par `GROUP BY`, en général sur le résultat d'un agrégat (`HAVING count(*) > 5`). `WHERE` filtre les **lignes avant** le regroupement ; `HAVING` filtre les **groupes après**.

## Analogie

Dans un concours par équipes : `WHERE` écarte d'abord les joueurs blessés, puis `HAVING` ne garde que les équipes qui ont marqué plus de 10 points.

## En pratique

```sql
CREATE TABLE vente (vendeur TEXT, montant REAL);
INSERT INTO vente VALUES ('Ada', 100), ('Ada', 250), ('Alan', 40), ('Grace', 500);
SELECT vendeur, sum(montant) AS total
FROM vente
WHERE montant > 50          -- lignes
GROUP BY vendeur
HAVING sum(montant) > 200;  -- groupes : Ada (350) et Grace (500)
```

## Pièges courants

- Mettre dans `HAVING` une condition sur des lignes : plus lent qu'un `WHERE`.
- Mettre un agrégat dans `WHERE` : erreur.
- Oublier `GROUP BY`.

## À retenir

- `WHERE` avant, `HAVING` après le regroupement.
- `HAVING` porte en général sur un agrégat.
- Filtrer le plus tôt possible.
