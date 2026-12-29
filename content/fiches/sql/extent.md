---
mot: EXTENT
titre: Extent
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Extent
  url: https://learn.microsoft.com/en-us/sql/relational-databases/pages-and-extents-architecture-guide
defis:
- affirmation: Un extent SQL Server est formé de huit pages contiguës.
  reponse: vrai
  explication: Un extent regroupe des pages voisines.
  phrase: Un extent regroupe des pages voisines.
- affirmation: Un extent est plus petit qu'une page et se range à l'intérieur.
  reponse: faux
  explication: Elle est plus petite et un extent en regroupe plusieurs.
  phrase: 'Confondre avec la page : elle est plus petite et un extent en regroupe plusieurs.'
---

## Définition

Suite de **pages contiguës allouée d'un seul bloc** à un objet. Le SGBD gère ainsi l'espace plus efficacement.

## Analogie

Réserver une rangée entière au cinéma plutôt que siège par siège.

## En pratique

```text
-- SQL Server
-- 1 page   = 8 Ko
-- 1 extent = 8 pages contiguës = 64 Ko
SELECT * FROM sys.dm_db_database_page_allocations
  (DB_ID(), OBJECT_ID('client'), NULL, NULL, 'DETAILED'); -- pages et extents
```

## Pièges courants

- Confondre avec la page : elle est plus petite et un extent en regroupe plusieurs.
- Croire sa taille identique partout : elle dépend du SGBD.

## À retenir

- Un extent regroupe des pages voisines.
- Dans SQL Server, il pèse 64 Ko.
