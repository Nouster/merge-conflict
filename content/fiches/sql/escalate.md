---
mot: ESCALATE
titre: ESCALATE
niveau: 2
voir_aussi: [GRANT, VERROU, ADMIN]
docs:
  - titre: Documentation Microsoft – ALTER TABLE
    url: https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-table-transact-sql
defis:
  - affirmation: "« Une escalade de verrous rend les verrous plus fins. »"
    reponse: faux
    explication: "C'est l'inverse : de nombreux verrous fins deviennent un verrou de table."
    phrase: "Une escalade de verrous remplace de nombreux verrous fins par un verrou de table."
  - affirmation: "« Une escalade de privilèges donne à un compte plus de droits que prévu. »"
    reponse: vrai
    explication: "C'est la faille de sécurité classique."
    phrase: "Une escalade de privilèges donne à un compte plus de droits que prévu."
---

## Définition

**Escalader** signifie obtenir **plus de droits ou plus de verrouillage que prévu**. Il y a deux sens : l'**escalade de privilèges** (un compte limité prend des droits d'administrateur) et l'**escalade de verrous** (SQL Server remplace des verrous de ligne par un verrou de table).

## Analogie

Une porte d'accès étage par étage : un badge visiteur qui ouvre soudain la salle des serveurs.

## En pratique

```text
-- SQL Server : empêcher l'escalade de verrous sur une table
ALTER TABLE dbo.commandes SET (LOCK_ESCALATION = DISABLE);
```

## Pièges courants

- Une escalade de privilèges donne à un compte plus de droits que prévu. C'est une faille à fermer.
- Ne pas confondre les deux sens : l'un touche la sécurité, l'autre la concurrence entre transactions.

## À retenir

- Une escalade de verrous remplace de nombreux verrous fins par un verrou de table.
- SQL Server escalade au-delà d'un seuil de verrous (environ 5 000 par défaut).
- Donner seulement les droits nécessaires : c'est le meilleur rempart contre l'escalade de privilèges.
