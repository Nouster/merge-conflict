---
mot: PARTITION
titre: PARTITION BY
niveau: 3
voir_aussi: [OVER, FENETRE, GROUP]
docs:
  - titre: Documentation SQLite – Fonctions de fenêtre
    url: https://www.sqlite.org/windowfunctions.html
defis:
  - affirmation: "`PARTITION BY` fusionne les lignes de chaque groupe comme `GROUP BY`."
    reponse: faux
    explication: "Il garde toutes les lignes ; il découpe seulement le calcul."
    phrase: "`PARTITION BY` garde toutes les lignes et découpe le calcul."
  - affirmation: "Sans `PARTITION BY`, la fenêtre couvre tout le résultat."
    reponse: vrai
    explication: "Un seul groupe."
    phrase: "Sans `PARTITION BY`, la fenêtre couvre tout le résultat."
---

## Définition

**`PARTITION BY`** découpe les lignes en groupes **pour une fonction de fenêtre**. Le calcul repart de zéro dans chaque groupe, mais **chaque ligne reste** dans le résultat.

## Analogie

Un classement par catégorie d'âge dans une course : tout le monde est sur la feuille, mais chacun a son rang dans sa catégorie.

## En pratique

```sql
CREATE TABLE vente (ville TEXT, vendeur TEXT, montant REAL);
INSERT INTO vente VALUES ('Lyon', 'Ada', 50), ('Lyon', 'Alan', 80), ('Paris', 'Grace', 60);
SELECT ville, vendeur, montant,
  SUM(montant) OVER (PARTITION BY ville) AS total_ville
FROM vente;   -- 3 lignes, total par ville répété sur chacune
```

## Pièges courants

- Le confondre avec `GROUP BY`, qui réduit à une ligne par groupe.
- Partitionner sur une colonne presque unique : chaque fenêtre ne contient qu'une ligne.

## À retenir

- `PARTITION BY` garde toutes les lignes et découpe le calcul.
- Sans `PARTITION BY`, la fenêtre couvre tout le résultat.
