---
mot: ROLLBACK
titre: Rollback
niveau: 3
voir_aussi: [TRANSACTION, ACID, VERROU]
docs:
  - titre: Documentation PostgreSQL – ROLLBACK
    url: https://www.postgresql.org/docs/current/sql-rollback.html
  - titre: Documentation PostgreSQL – SAVEPOINT
    url: https://www.postgresql.org/docs/current/sql-savepoint.html
defis:
  - affirmation: "En auto-commit, il n'y a rien à annuler avec `ROLLBACK`."
    reponse: vrai
    explication: "Chaque requête est déjà validée seule."
    phrase: "Oublier qu'en auto-commit chaque requête est validée seule : rien à annuler."
  - affirmation: "`ROLLBACK` peut annuler ce qui a déjà été validé par `COMMIT`."
    reponse: faux
    explication: "Impossible après `COMMIT`."
    phrase: "Impossible après `COMMIT`."
---

## Définition

**`ROLLBACK`** annule toutes les modifications de la transaction en cours : la base revient exactement à l'état d'avant `BEGIN`. Un **`SAVEPOINT`** pose un point de reprise à l'intérieur de la transaction, pour n'annuler qu'une partie avec `ROLLBACK TO`.

## Analogie

Le bouton « Annuler la commande » avant le paiement : le panier se vide, comme si rien n'avait été ajouté.

## En pratique

```sql
CREATE TABLE panier (article TEXT);
BEGIN;
INSERT INTO panier VALUES ('clavier');
SAVEPOINT avant_souris;
INSERT INTO panier VALUES ('souris');
ROLLBACK TO avant_souris;        -- annule seulement la souris
COMMIT;
SELECT * FROM panier;            -- clavier

BEGIN;
DELETE FROM panier;
ROLLBACK;                        -- tout annulé
SELECT count(*) FROM panier;     -- 1
```

## Pièges courants

- Croire qu'un `ROLLBACK` annule ce qui est déjà validé par `COMMIT`.
- Oublier qu'en auto-commit chaque requête est validée seule : rien à annuler.
- Annuler sans journaliser la cause de l'erreur.
- Ne pas confondre avec le rollback d'un déploiement (DevOps), qui remet en service la version précédente de l'application.

## À retenir

- Annule toute la transaction en cours.
- `SAVEPOINT` pour annuler une partie.
- Impossible après `COMMIT`.
