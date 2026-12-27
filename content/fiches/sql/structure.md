---
mot: STRUCTURE
titre: Structure d'une base
niveau: 3
voir_aussi: [DDL, SCHEMA, TABLE]
docs:
  - titre: Documentation PostgreSQL – pg_dump
    url: https://www.postgresql.org/docs/current/app-pgdump.html
defis:
  - affirmation: "pg_dump --schema-only exporte aussi toutes les lignes des tables."
    reponse: faux
    explication: "Il n'exporte que la structure ; les données demandent un export séparé."
    phrase: "Oublier que --schema-only n'exporte pas les données : il faut un export séparé."
  - affirmation: "La structure décrit les tables, colonnes, types et contraintes, sans les données."
    reponse: vrai
    explication: "C'est le plan de la base, sans son contenu."
    phrase: "Structure = tables, colonnes, contraintes."
---

## Définition

La **structure** d'une base décrit ses **tables, colonnes, types et contraintes**, sans les données. Un export de structure, comme `pg_dump --schema-only`, permet de recréer le schéma dans un autre environnement.

## Analogie

Le plan d'un immeuble, sans les habitants. Un plan ne montre pas l'état des pièces, seulement leur forme.

## En pratique

```text
pg_dump --schema-only shop > schema.sql
```

## Pièges courants

- Oublier que --schema-only n'exporte pas les données : il faut un export séparé.
- Confondre schéma et base : dans PostgreSQL, un schéma est un espace de noms à l'intérieur d'une base.

## À retenir

- Structure = tables, colonnes, contraintes.
- Sans données, l'export est léger.
- Versionner le schéma avec les migrations.
