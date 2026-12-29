---
mot: ELT
titre: ELT
niveau: 2
voir_aussi: []
docs:
- titre: docs.getdbt.com
  url: https://docs.getdbt.com/terms/elt
defis:
- affirmation: Charger puis transformer.
  reponse: vrai
  explication: ELT charge les données brutes dans l'entrepôt puis les transforme sur place avec SQL..
  phrase: Charger puis transformer.
- affirmation: 'Bonne idée : charger des données sensibles sans les masquer.'
  reponse: faux
  explication: Les filtrer avant.
  phrase: 'Charger des données sensibles sans les masquer : les filtrer avant.'
---

## Définition

**ELT** charge les données brutes dans l'entrepôt puis les transforme sur place avec SQL.

## Analogie

Ranger d'abord les courses, cuisiner ensuite.

## En pratique

```sql
CREATE TABLE ventes_brutes (id INTEGER, total INTEGER);
CREATE TABLE ventes_propres AS
  SELECT * FROM ventes_brutes WHERE total > 0; -- transformation après chargement
```

## Pièges courants

- Charger des données sensibles sans les masquer : les filtrer avant.
- Ne pas garder le brut : on ne peut plus rejouer la transformation.

## À retenir

- Charger puis transformer.
- L'entrepôt fait le calcul.
