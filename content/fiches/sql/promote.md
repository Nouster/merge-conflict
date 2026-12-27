---
mot: PROMOTE
titre: PROMOTE
niveau: 3
voir_aussi: ["REPLICATION", "NODE", "MASTER"]
docs:
  - titre: "Documentation PostgreSQL – pg_ctl"
    url: https://www.postgresql.org/docs/current/app-pg-ctl.html
defis:
  - affirmation: "On peut promouvoir un réplica sans arrêter l'ancien primaire, sans risque."
    reponse: faux
    explication: "Deux primaires en même temps cassent les données."
    phrase: "Deux primaires en même temps cassent les données."
  - affirmation: "`pg_ctl promote` fait passer un réplica en serveur primaire."
    reponse: vrai
    explication: "Le réplica accepte alors les écritures."
    phrase: "`pg_ctl promote` fait passer un réplica en primaire."
---

## Définition

**Promouvoir** un réplica, c'est le faire passer en **serveur primaire** (il accepte les écritures) après la panne de l'ancien. Dans PostgreSQL, on utilise `pg_ctl promote`.

## Analogie

Un adjoint qui prend la direction quand le directeur est absent : une seule personne doit signer à la fois.

## En pratique

```text
pg_ctl promote -D $PGDATA   -- le réplica devient primaire
```

## Pièges courants

- Promouvoir sans vérifier que l'ancien primaire est arrêté : deux primaires en même temps cassent les données (split-brain).
- Oublier que l'ancien primaire doit être reconstruit ou resynchronisé avant de redevenir réplica.

## À retenir

- Deux primaires en même temps cassent les données.
- `pg_ctl promote` fait passer un réplica en primaire.
- `pg_ctl promote` = réplica → primaire.
- Un seul primaire à la fois.
