---
mot: MIGRATION
titre: Migration de schéma
niveau: 3
voir_aussi: [SCHEMA, TRANSACTION, INTEGRITE]
docs:
  - titre: Documentation Flyway – Migrations
    url: https://documentation.red-gate.com/fd/migrations-271585107.html
defis:
  - affirmation: "Modifier une migration déjà appliquée en production fait refuser le démarrage à Flyway."
    reponse: vrai
    explication: "On en ajoute une nouvelle."
    phrase: "Modifier une migration déjà appliquée en production : les bases ne sont plus identiques, Flyway refuse de démarrer."
  - affirmation: "Une migration peut être modifiée après avoir été appliquée."
    reponse: faux
    explication: "Jamais : on en ajoute une."
    phrase: "Jamais modifiée après coup : on en ajoute une."
---

## Définition

Une **migration** est un **script versionné** qui fait évoluer le schéma de la base : ajouter une colonne, une table, un index. Un outil comme Flyway ou Liquibase applique chaque migration **une seule fois**, dans l'ordre, et note celles déjà passées.

## Analogie

Les avenants d'un contrat, numérotés : on ne réécrit jamais le contrat signé, on ajoute l'avenant suivant.

## En pratique

```sql
-- V1__creation_client.sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);

-- V2__ajout_email.sql
ALTER TABLE client ADD COLUMN email TEXT;
CREATE UNIQUE INDEX idx_client_email ON client(email);
```

## Pièges courants

- Modifier une migration déjà appliquée en production : les bases ne sont plus identiques, Flyway refuse de démarrer.
- Modifier la base à la main : la base et les scripts divergent.

## À retenir

- Script versionné, appliqué une seule fois.
- Jamais modifiée après coup : on en ajoute une.
- Le schéma vit avec le code, dans Git.
