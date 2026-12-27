---
mot: DBMS
titre: DBMS
niveau: 1
voir_aussi: ["SQL", "DATABASE", "SERVER"]
docs:
  - titre: "Documentation PostgreSQL – Introduction"
    url: https://www.postgresql.org/docs/current/intro-whatis.html
defis:
  - affirmation: "SQL et SGBD désignent le même logiciel."
    reponse: faux
    explication: "SQL est le langage ; le SGBD est le logiciel qui l’exécute."
    phrase: "Dire « SQL » pour désigner le logiciel : SQL est le langage."
  - affirmation: "PostgreSQL, MySQL et Oracle sont des SGBD."
    reponse: vrai
    explication: "Ce sont des logiciels qui gèrent des bases de données."
    phrase: "Le SGBD gère les données."
---

## Définition

Un **SGBD** (système de gestion de bases de données) est le logiciel qui range les données, gère les accès et exécute les requêtes SQL. PostgreSQL, MySQL et Oracle sont des SGBD ; SQLite est une bibliothèque intégrée à l’application.

## Analogie

Le gardien d’un entrepôt : il range, surveille les accès et sort les marchandises demandées.

## En pratique

```sql
SELECT sqlite_version();
```

## Pièges courants

- Dire « SQL » pour désigner le logiciel : SQL est le langage.
- Croire qu’un SGBD ne gère qu’une base : il peut en gérer plusieurs.

## À retenir

- Le SGBD gère les données.
- SQL est le langage qu’on lui envoie.
- Le SGBD peut être un serveur ou une bibliothèque.
