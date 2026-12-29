---
mot: ETL
titre: ETL
niveau: 1
voir_aussi: []
docs:
- titre: Documentation ETL
  url: https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl
defis:
- affirmation: Dans un ETL, les données sont transformées avant leur chargement.
  reponse: vrai
  explication: La transformation précède le chargement.
  phrase: La transformation précède le chargement.
- affirmation: Un ETL peut charger des données sans contrôle, les erreurs disparaissent ensuite.
  reponse: faux
  explication: Les erreurs se propagent aux rapports.
  phrase: 'Charger sans contrôler la qualité : les erreurs se propagent aux rapports.'
---

## Définition

Chaîne qui **extrait des données, les transforme puis les charge** dans une cible. Elle réunit des sources hétérogènes sous un format propre.

## Analogie

La cuisine d'un restaurant : on reçoit les produits, on les prépare, puis on sert.

## En pratique

```sql
CREATE TABLE source (nom TEXT, montant TEXT);
CREATE TABLE entrepot (nom TEXT, montant REAL);
INSERT INTO source VALUES (' ada ', '12.5');
INSERT INTO entrepot -- chargement
SELECT UPPER(TRIM(nom)), CAST(montant AS REAL) FROM source; -- transformation
```

## Pièges courants

- Charger sans contrôler la qualité : les erreurs se propagent aux rapports.
- Relancer un traitement qui duplique les lignes : le rendre rejouable.

## À retenir

- La transformation précède le chargement.
- En ELT, l'ordre des deux dernières étapes s'inverse.
