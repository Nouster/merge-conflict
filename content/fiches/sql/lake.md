---
mot: LAKE
titre: LAKE
niveau: 3
voir_aussi: ["DATA", "CSV", "STAGING"]
docs:
  - titre: "Wikipédia – Data lake"
    url: https://en.wikipedia.org/wiki/Data_lake
defis:
  - affirmation: "Un data lake impose un schéma strict avant toute écriture."
    reponse: faux
    explication: "Il stocke des fichiers bruts ; le schéma est lu au moment de l'usage."
    phrase: "Il stocke des fichiers bruts, sans schéma imposé à l'écriture."
  - affirmation: "Un data lake peut contenir des fichiers Parquet ou CSV bruts."
    reponse: vrai
    explication: "Le format du fichier change beaucoup la vitesse de lecture."
    phrase: "Il peut contenir des fichiers Parquet ou CSV bruts."
---

## Définition

Un **data lake** (lac de données) est un **stockage de fichiers bruts** (CSV, Parquet, JSON) dans un stockage objet, **sans schéma imposé à l'écriture**. On décide de la structure au moment de la lecture.

## Analogie

Un grenier où l'on range tout en vrac : rapide à remplir, mais il faut savoir où chercher pour retrouver quelque chose.

## En pratique

```text
s3://data-lake/raw/2026/*.parquet   -- fichiers bruts, un par jour
-- Un moteur de requête lit ces fichiers et leur applique un schéma au moment de la requête.
```

## Pièges courants

- Croire que l'on peut tout jeter sans règle : sans organisation, le lac devient un marécage (data swamp).
- Croire que le format n'importe pas : Parquet ou CSV changent beaucoup la vitesse de lecture.

## À retenir

- Il stocke des fichiers bruts, sans schéma imposé à l'écriture.
- Il peut contenir des fichiers Parquet ou CSV bruts.
- Fichiers bruts, schéma à la lecture.
- Sans règles, il devient inexploitable.
