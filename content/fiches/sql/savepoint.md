---
mot: SAVEPOINT
titre: SAVEPOINT
niveau: 3
voir_aussi: [TRANSACTION, ROLLBACK, ACID]
docs:
  - titre: Documentation PostgreSQL – SAVEPOINT
    url: https://www.postgresql.org/docs/current/sql-savepoint.html
defis:
  - affirmation: "`ROLLBACK TO` termine la transaction."
    reponse: faux
    explication: "Il faut encore `COMMIT` ou `ROLLBACK`."
    phrase: "Croire que `ROLLBACK TO` termine la transaction : il faut encore `COMMIT` ou `ROLLBACK`."
  - affirmation: "`ROLLBACK TO` annule seulement ce qui suit le point de retour."
    reponse: vrai
    explication: "La transaction continue ensuite."
    phrase: "`ROLLBACK TO` annule seulement la fin."
---

## Définition

Un **`SAVEPOINT`** pose un **point de retour** au milieu d'une transaction. `ROLLBACK TO` annule seulement ce qui a suivi ce point ; le reste de la transaction continue et pourra être validé.

## Analogie

Une sauvegarde dans un jeu vidéo avant le boss : si on perd, on recommence de là, pas depuis le début du niveau.

## En pratique

```sql
CREATE TABLE panier (article TEXT, prix REAL);
BEGIN;
INSERT INTO panier VALUES ('clavier', 49);
SAVEPOINT avant_remise;
UPDATE panier SET prix = prix - 100;      -- erreur : prix négatif
ROLLBACK TO avant_remise;                 -- seule la remise est annulée
COMMIT;                                   -- le clavier à 49 reste
SELECT * FROM panier;
```

## Pièges courants

- Croire que `ROLLBACK TO` termine la transaction : il faut encore `COMMIT` ou `ROLLBACK`.
- En poser des dizaines dans une boucle : chacun a un coût pour la base.

## À retenir

- Point de retour dans une transaction.
- `ROLLBACK TO` annule seulement la fin.
- La transaction continue ensuite.
