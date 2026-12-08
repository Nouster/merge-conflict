---
mot: SCHEMA
titre: Schéma
niveau: 2
voir_aussi: [TABLE, COLONNE, CONTRAINTE, VUE]
docs:
  - titre: Documentation PostgreSQL – Schemas
    url: https://www.postgresql.org/docs/current/ddl-schemas.html
defis:
  - affirmation: "Le schéma décrit la structure, pas les données."
    reponse: vrai
    explication: "Tables, colonnes, types, contraintes."
    phrase: "La structure, pas les données."
  - affirmation: "Modifier le schéma de production à la main est sans risque."
    reponse: faux
    explication: "Les environnements divergent."
    phrase: "Modifier le schéma de production à la main : les environnements divergent."
---

## Définition

Le **schéma** est la **structure** de la base : tables, colonnes, types, contraintes, index, vues. Dans PostgreSQL, un schéma est aussi un espace de noms qui regroupe des tables. Les évolutions du schéma se font par des **migrations** versionnées (Flyway, Liquibase), appliquées dans l'ordre sur chaque environnement.

## Analogie

Le plan d'un bâtiment : il décrit les pièces et les murs, pas les meubles. Et pour abattre une cloison, on fait un nouveau plan daté.

## En pratique

```sql
-- V1__creation.sql (migration Flyway)
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);

-- V2__ajout_email.sql
ALTER TABLE client ADD COLUMN email TEXT;

-- Lire le schéma (SQLite)
SELECT name, sql FROM sqlite_schema WHERE type = 'table';
```

## Pièges courants

- Modifier le schéma de production à la main : les environnements divergent.
- Modifier une migration déjà appliquée au lieu d'en écrire une nouvelle.
- Changer un schéma sans penser aux données existantes.

## À retenir

- La structure, pas les données.
- Évolutions par migrations versionnées.
- Une migration appliquée ne se modifie plus.
