---
mot: PRODUIT
titre: Produit cartésien
niveau: 2
voir_aussi: [CROSS, JOINTURE, INNER]
docs:
  - titre: Wikipédia – Produit cartésien
    url: https://fr.wikipedia.org/wiki/Produit_cart%C3%A9sien
defis:
  - affirmation: "Un produit cartésien de 100 et 1 000 lignes donne 1 100 lignes."
    reponse: faux
    explication: "Il en donne 100 000 : on multiplie."
    phrase: "Le nombre de lignes est le produit des deux tables."
  - affirmation: "Oublier la condition d'une jointure fabrique un produit cartésien."
    reponse: vrai
    explication: "`FROM a, b` sans `WHERE` le donne aussi."
    phrase: "Oublier la condition d'une jointure : on fabrique un produit cartésien."
---

## Définition

Le **produit cartésien** de deux tables contient **toutes les paires** possibles : chaque ligne de l'une avec chaque ligne de l'autre. Son nombre de lignes est le **produit** des deux.

## Analogie

Toutes les poignées de main entre deux équipes : chaque joueur serre la main de chaque adversaire.

## En pratique

```sql
CREATE TABLE a (x INTEGER);
CREATE TABLE b (y INTEGER);
INSERT INTO a VALUES (1), (2);
INSERT INTO b VALUES (10), (20), (30);
SELECT count(*) FROM a, b;   -- 6 : virgule sans condition
```

## Pièges courants

- Oublier la condition d'une jointure : on fabrique un produit cartésien.
- Corriger un résultat gonflé avec `DISTINCT` au lieu de réparer la jointure.

## À retenir

- Le nombre de lignes est le produit des deux tables.
- Une jointure, c'est un produit cartésien filtré par sa condition.
