---
mot: POSTGRES
titre: POSTGRES
niveau: 1
voir_aussi: [PSQL, SERIAL, ORACLE]
docs:
  - titre: Documentation PostgreSQL
    url: https://www.postgresql.org/docs/current/
defis:
  - affirmation: "PostgreSQL est un logiciel propriétaire vendu par Oracle."
    reponse: faux
    explication: "PostgreSQL est un logiciel libre, sans éditeur unique."
    phrase: "PostgreSQL est un logiciel libre, sans éditeur unique."
  - affirmation: "PostgreSQL est une base libre, dont le logo est un éléphant."
    reponse: vrai
    explication: "Son surnom courant, « Postgres », va avec cet éléphant."
    phrase: "PostgreSQL est une base libre, avec un éléphant pour logo."
---

## Définition

**PostgreSQL**, souvent appelé « Postgres », est une base de données relationnelle libre et très complète. Son logo est un éléphant.

## Analogie

Une boîte à outils libre et très complète : on peut l'utiliser partout, et elle a des outils que les petites trousses n'ont pas.

## En pratique

```text
psql -h localhost -U ada boutique
```

## Pièges courants

- Confondre le rôle `postgres` (super-utilisateur par défaut) avec le nom du logiciel.
- Utiliser des fonctions propres à PostgreSQL, comme `SERIAL` ou `RETURNING`, dans SQLite ou MySQL.

## À retenir

- PostgreSQL est un logiciel libre, sans éditeur unique.
- PostgreSQL est une base libre, avec un éléphant pour logo.
- Son surnom courant est « Postgres ».
