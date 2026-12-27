---
mot: ROLE
titre: ROLE (rôle)
niveau: 3
voir_aussi: [GRANT, POLICY, REVOKE]
docs:
  - titre: Documentation PostgreSQL – CREATE ROLE
    url: https://www.postgresql.org/docs/current/sql-createrole.html
defis:
  - affirmation: "Un rôle NOLOGIN peut ouvrir une connexion à la base."
    reponse: faux
    explication: "NOLOGIN interdit la connexion : le rôle ne sert qu'à regrouper des droits."
    phrase: "Un rôle `NOLOGIN` ne sert pas à se connecter : il faut le donner à un rôle qui peut."
  - affirmation: "Dans PostgreSQL, un utilisateur est un rôle avec LOGIN."
    reponse: vrai
    explication: "CREATE USER ne fait que créer un rôle avec LOGIN."
    phrase: "Dans PostgreSQL, un utilisateur est un rôle avec `LOGIN` : `CREATE USER` ne fait que cela."
---

## Définition

Un **rôle** regroupe des droits : on accorde des permissions à un rôle, puis on lui donne des utilisateurs. `NOLOGIN` fait d'un rôle un simple groupe, qui ne peut pas se connecter.

## Analogie

Un badge « lecture seule » remis à plusieurs personnes : le droit est porté par le badge, pas recopié sur chaque personne.

## En pratique

```text
-- PostgreSQL
CREATE ROLE lecture NOLOGIN;
GRANT SELECT ON client TO lecture;
CREATE ROLE ada LOGIN IN ROLE lecture;
```

## Pièges courants

- Dans PostgreSQL, un utilisateur est un rôle avec `LOGIN` : `CREATE USER` ne fait que cela.
- Un rôle `NOLOGIN` ne sert pas à se connecter : il faut le donner à un rôle qui peut.

## À retenir

- Les droits vont aux rôles, les rôles aux utilisateurs.
- `NOLOGIN` : un groupe, pas un compte.
- Préférer un rôle de groupe à des `GRANT` répétés pour chaque utilisateur.
