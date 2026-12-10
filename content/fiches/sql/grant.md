---
mot: GRANT
titre: GRANT
niveau: 3
voir_aussi: [REVOKE, AUDIT, PROCEDURE]
docs:
  - titre: Documentation PostgreSQL – GRANT
    url: https://www.postgresql.org/docs/current/sql-grant.html
defis:
  - affirmation: "SQLite gère les droits avec `GRANT`."
    reponse: faux
    explication: "SQLite n'a pas de comptes : ses droits sont ceux du fichier."
    phrase: "SQLite n'a pas `GRANT` : ses droits sont ceux du fichier."
  - affirmation: "On donne à chaque application seulement les droits dont elle a besoin."
    reponse: vrai
    explication: "C'est le principe du moindre privilège."
    phrase: "On donne à chaque application seulement les droits dont elle a besoin."
---

## Définition

**`GRANT`** **accorde** un droit (`SELECT`, `INSERT`, `UPDATE`, `DELETE`…) sur une table ou une base à un utilisateur ou à un rôle. Il existe dans PostgreSQL, MySQL, Oracle ; pas dans SQLite.

## Analogie

Donner un badge qui ouvre seulement les salles dont on a besoin.

## En pratique

```bash
# PostgreSQL : un compte de lecture seule pour les tableaux de bord
psql -d boutique -c "CREATE ROLE lecteur LOGIN PASSWORD 'change-moi';"
psql -d boutique -c "GRANT SELECT ON client, commande TO lecteur;"
```

## Pièges courants

- Connecter l'application avec le compte administrateur : une injection devient une catastrophe.
- Accorder `ALL` par facilité.

## À retenir

- On donne à chaque application seulement les droits dont elle a besoin.
- SQLite n'a pas `GRANT` : ses droits sont ceux du fichier.
