---
mot: SQL
titre: SQL
niveau: 1
voir_aussi: [RESOURCE, PROVIDER]
docs:
  - titre: Documentation de PostgreSQL – Le langage SQL
    url: https://www.postgresql.org/docs/current/sql.html
defis:
  - affirmation: "SQL est le nom d'un logiciel de base de données précis."
    reponse: faux
    explication: "C'est un langage, compris par de nombreux moteurs."
    phrase: "Confondre SQL, le langage, avec un moteur comme PostgreSQL."
  - affirmation: "SQL sert à interroger des bases relationnelles."
    reponse: vrai
    explication: "Les données y sont rangées en tables."
    phrase: "SQL interroge des bases relationnelles."
---

## Définition

**SQL** est le **langage** des bases de données **relationnelles** : il permet de créer des tables, d'y lire et d'y modifier des données.

## Analogie

La langue dans laquelle on passe commande à un archiviste qui range tout en tableaux.

## En pratique

```sql
-- lit les serveurs de production
CREATE TABLE serveurs (nom TEXT, env TEXT);
SELECT nom FROM serveurs WHERE env = 'prod';
```

## Pièges courants

- Confondre SQL, le langage, avec un moteur comme PostgreSQL.
- Coller une saisie utilisateur dans la requête : c'est la porte à l'injection.

## À retenir

- SQL interroge des bases relationnelles.
- Tables, lignes, colonnes.
