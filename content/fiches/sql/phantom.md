---
mot: PHANTOM
titre: Lecture fantôme
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Lecture fantôme
  url: https://www.postgresql.org/docs/current/transaction-iso.html
defis:
- affirmation: Une transaction SERIALIZABLE ne subit pas de lecture fantôme.
  reponse: vrai
  explication: Elle porte sur les lignes qui apparaissent.
  phrase: Elle porte sur les lignes qui apparaissent.
- affirmation: Une lecture fantôme est le changement d'une ligne déjà lue par la transaction.
  reponse: faux
  explication: Celle-ci change une ligne déjà lue.
  phrase: 'La confondre avec la lecture non répétable : celle-ci change une ligne déjà lue.'
---

## Définition

Anomalie où **une même requête relancée trouve de nouvelles lignes** validées par une autre transaction. Elle concerne des ensembles de lignes.

## Analogie

On recompte une salle et un invité est arrivé entre les deux comptages.

## En pratique

```text
-- Session A (READ COMMITTED)
BEGIN;
SELECT COUNT(*) FROM billet;  -- 10
-- Session B : INSERT puis COMMIT
SELECT COUNT(*) FROM billet;  -- 11 : ligne fantôme
COMMIT;
```

## Pièges courants

- La confondre avec la lecture non répétable : celle-ci change une ligne déjà lue.
- Croire REPEATABLE READ identique partout : PostgreSQL y bloque aussi ces lectures.

## À retenir

- Elle porte sur les lignes qui apparaissent.
- SERIALIZABLE l'interdit.
