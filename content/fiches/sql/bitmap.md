---
mot: BITMAP
titre: BITMAP
niveau: 3
voir_aussi: [HEAP, BTREE, INDEX]
docs:
  - titre: PostgreSQL – Bitmap Scans
    url: https://www.postgresql.org/docs/current/indexes-bitmap-scans.html
defis:
  - affirmation: "Un index bitmap convient aux colonnes à peu de valeurs distinctes."
    reponse: vrai
    explication: "Chaque valeur a son tableau de bits : peu de valeurs, peu de tableaux."
    phrase: "Un index bitmap convient aux colonnes à peu de valeurs distinctes."
  - affirmation: "Un index bitmap est le meilleur choix pour une clé primaire unique."
    reponse: faux
    explication: "Avec une valeur par ligne, les tableaux de bits sont presque vides : un B-tree convient mieux."
    phrase: "Index bitmap sur une clé primaire unique : un B-tree convient mieux."
---

## Définition

Un **bitmap** est une carte de bits qui marque les lignes ou les pages utiles. PostgreSQL en construit une **à la volée** (`Bitmap Index Scan` puis `Bitmap Heap Scan`) ; Oracle a un **index bitmap**, avec un tableau de bits par valeur.

## Analogie

Une feuille de présence par cours : une case par élève, cochée s'il est inscrit. Croiser deux cours revient à comparer des cases.

## En pratique

```text
-- Oracle : index bitmap sur une colonne à 3 valeurs
CREATE BITMAP INDEX idx_statut ON commande (statut);

-- PostgreSQL n'a pas d'index bitmap persistant :
-- il construit un "Bitmap Heap Scan" à la volée
```

## Pièges courants

- Index bitmap sur une clé primaire unique : un B-tree convient mieux.
- Un index bitmap est lourd à mettre à jour : à éviter sur une table très écrite.

## À retenir

- Un index bitmap contient un tableau de bits par valeur.
- Un index bitmap convient aux colonnes à peu de valeurs distinctes.
- En PostgreSQL, le bitmap est une stratégie de lecture, pas un objet créé par `CREATE`.
