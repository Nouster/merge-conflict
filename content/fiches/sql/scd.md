---
mot: SCD
titre: SCD (Slowly Changing Dimension)
niveau: 2
voir_aussi: []
docs:
- titre: Documentation SCD (Slowly Changing Dimension)
  url: https://learn.microsoft.com/en-us/power-bi/guidance/star-schema
defis:
- affirmation: Une SCD de type 2 ajoute une ligne à chaque changement suivi.
  reponse: vrai
  explication: Le type 2 conserve l'historique.
  phrase: Le type 2 conserve l'historique.
- affirmation: Une SCD de type 1 conserve toutes les anciennes valeurs de l'attribut.
  reponse: faux
  explication: Ajouter une nouvelle version.
  phrase: 'Écraser la valeur alors que l''historique compte : ajouter une nouvelle version.'
---

## Définition

Dimension dont les **attributs changent rarement, avec une règle pour garder ou non l'historique**. Elle garde les analyses passées cohérentes.

## Analogie

Un carnet d'adresses : on rature l'ancienne, ou on ajoute une ligne datée.

## En pratique

```sql
CREATE TABLE dim_client (cle INTEGER PRIMARY KEY, client INTEGER,
  ville TEXT, debut TEXT, fin TEXT);
INSERT INTO dim_client VALUES (1, 7, 'Lyon', '2024-01-01', NULL);
UPDATE dim_client SET fin = '2026-01-01' WHERE cle = 1;
INSERT INTO dim_client VALUES (2, 7, 'Nice', '2026-01-01', NULL); -- type 2
```

## Pièges courants

- Écraser la valeur alors que l'historique compte : ajouter une nouvelle version.
- Utiliser l'identifiant métier comme clé unique : il faut une clé par version.

## À retenir

- Le type 2 conserve l'historique.
- Le type 1 écrase l'ancienne valeur.
