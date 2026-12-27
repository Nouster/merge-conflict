---
mot: DUPLICATE
titre: DUPLICATE
niveau: 2
voir_aussi: [DISTINCT, UNIQUE]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "`DISTINCT` supprime les doublons de la table."
    reponse: faux
    explication: "Il ne filtre que le résultat de la requête ; les lignes restent dans la table."
    phrase: "Croire que `DISTINCT` supprime les lignes de la table : il ne filtre que le résultat."
  - affirmation: "`PRIMARY KEY` ou `UNIQUE` empêchent les doublons à l'insertion."
    reponse: vrai
    explication: "La base refuse une ligne dont les colonnes concernées existent déjà."
    phrase: "`PRIMARY KEY` ou `UNIQUE` empêchent les doublons sur leurs colonnes."
---

## Définition

Un **doublon** est une ligne répétée à l'identique. Une table sans clé primaire ni contrainte `UNIQUE` peut en accumuler ; `DISTINCT` les masque dans un résultat, sans les supprimer de la table.

## Analogie

Une liste d'invités où le même nom apparaît deux fois : on barre la seconde ligne sur la copie, pas sur le registre.

## En pratique

```sql
CREATE TABLE vente (produit TEXT, jour TEXT);
INSERT INTO vente VALUES ('Stylo', 'lundi'), ('Stylo', 'lundi'), ('Sac', 'mardi');

SELECT DISTINCT produit, jour FROM vente;  -- Stylo/lundi une seule fois
```

## Pièges courants

- Croire que `DISTINCT` supprime les lignes de la table : il ne filtre que le résultat.
- Croire qu'une table ne peut pas avoir de doublons sans clé : sans `PRIMARY KEY` ni `UNIQUE`, rien ne l'empêche.

## À retenir

- `DISTINCT` masque les doublons dans le résultat.
- `PRIMARY KEY` ou `UNIQUE` empêchent les doublons sur leurs colonnes.
