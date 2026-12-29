---
mot: PARTIAL
titre: Index partiel
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Index partiel
  url: https://www.postgresql.org/docs/current/indexes-partial.html
defis:
- affirmation: Un index partiel ne contient que les lignes qui vérifient sa condition.
  reponse: vrai
  explication: La condition de la requête doit correspondre.
  phrase: La condition de la requête doit correspondre.
- affirmation: Un index partiel sert à toute requête sur la colonne, même sans la condition.
  reponse: faux
  explication: L'index ne peut alors pas servir.
  phrase: 'Oublier la condition dans la requête : l''index ne peut alors pas servir.'
---

## Définition

Index qui **ne couvre que les lignes vérifiant une condition**. Il est plus petit et moins coûteux à tenir à jour.

## Analogie

Un répertoire où l'on ne note que les clients encore actifs.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, email TEXT, actif INTEGER);
CREATE INDEX idx_actifs ON client (email)
  WHERE actif = 1;  -- seules ces lignes sont indexées
SELECT id FROM client WHERE actif = 1 AND email = 'a@b.fr';
```

## Pièges courants

- Oublier la condition dans la requête : l'index ne peut alors pas servir.
- Indexer presque toutes les lignes : le gain devient négligeable.

## À retenir

- La condition de la requête doit correspondre.
- Il convient à un petit sous-ensemble souvent lu.
