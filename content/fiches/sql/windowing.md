---
mot: WINDOWING
titre: WINDOWING
niveau: 3
voir_aussi: ["OVER", "ROWS", "GROUP"]
docs:
  - titre: "Documentation PostgreSQL – Fonctions de fenêtre"
    url: https://www.postgresql.org/docs/current/tutorial-window.html
defis:
  - affirmation: "Une fonction de fenêtre réduit le nombre de lignes comme un `GROUP BY`."
    reponse: faux
    explication: "Une fenêtre garde chaque ligne, contrairement à un `GROUP BY`."
    phrase: "Une fenêtre garde chaque ligne, contrairement à un `GROUP BY`."
  - affirmation: "On ne peut pas utiliser une fonction de fenêtre dans un `WHERE`."
    reponse: vrai
    explication: "Elle s'exécute après `WHERE`, `GROUP BY` et `HAVING`."
    phrase: "Elle s'exécute après `WHERE`, `GROUP BY` et `HAVING`."
---

## Définition

Le **fenêtrage** (windowing) fait un **calcul sur des lignes voisines** avec `OVER (…)`, **sans les regrouper** : chaque ligne garde sa place et reçoit une valeur calculée sur sa fenêtre.

## Analogie

Un professeur qui note chaque élève et voit en même temps la moyenne de sa classe, sans fusionner les copies.

## En pratique

```sql
CREATE TABLE vente (vendeur TEXT, montant INTEGER);
INSERT INTO vente VALUES ('Ada', 10), ('Ada', 30), ('Alan', 20);

SELECT vendeur, montant,
  SUM(montant) OVER (PARTITION BY vendeur) AS total_vendeur
FROM vente;
```

## Pièges courants

- Confondre avec `GROUP BY` : un `GROUP BY` réduit les lignes, une fenêtre les garde toutes.
- Vouloir une fonction de fenêtre dans `WHERE` : elle s'exécute après `WHERE`, `GROUP BY` et `HAVING`.

## À retenir

- Une fenêtre garde chaque ligne, contrairement à un `GROUP BY`.
- Elle s'exécute après `WHERE`, `GROUP BY` et `HAVING`.
- `OVER (…)` calcule sur des voisines sans regrouper.
- Une ligne par ligne d'origine.
