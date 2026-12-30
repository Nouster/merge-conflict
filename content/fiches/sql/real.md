---
mot: REAL
titre: REAL
niveau: 2
voir_aussi: []
docs:
- titre: Documentation REAL
  url: https://www.postgresql.org/docs/current/datatype-numeric.html
defis:
- affirmation: Un type flottant ne représente pas exactement toutes les valeurs décimales.
  reponse: vrai
  explication: Les valeurs sont approchées.
  phrase: Les valeurs sont approchées.
- affirmation: REAL convient pour stocker des montants au centime exact.
  reponse: faux
  explication: Utiliser NUMERIC.
  phrase: 'Stocker de l''argent dans ce type : utiliser NUMERIC.'
---

## Définition

Type numérique **à virgule flottante, approché**, sur 4 octets dans PostgreSQL. Il est compact mais imprécis.

## Analogie

Une règle graduée : la mesure est bonne, pas parfaite.

## En pratique

```sql
CREATE TABLE mesure (valeur REAL);  -- flottant approché
INSERT INTO mesure VALUES (0.1), (0.2);
SELECT SUM(valeur) = 0.3 FROM mesure;  -- 0 : faux
```

## Pièges courants

- Stocker de l'argent dans ce type : utiliser NUMERIC.
- Comparer deux flottants avec une égalité stricte : accepter un écart.

## À retenir

- Les valeurs sont approchées.
- Sa taille diffère selon le SGBD.
