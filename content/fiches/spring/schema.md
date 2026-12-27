---
mot: SCHEMA
titre: "Schéma (schema)"
niveau: 1
voir_aussi: ["SQL", "DIALECT"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "CREATE TABLE définit une partie du schéma."
    reponse: vrai
    explication: "Elle décrit la structure, pas les lignes."
    phrase: "Structure sans données"
  - affirmation: "Un schéma contient les lignes de la base."
    reponse: faux
    explication: "Les lignes sont les données, pas le schéma."
    phrase: "Le schéma contient toutes les données."
---

## Définition

Un **schéma** décrit la structure d'une base : tables, colonnes, types et contraintes, sans les données.

## Analogie

Comme le plan d'un immeuble : les pièces existent même vides.

## En pratique

```sql
CREATE TABLE client (
    id BIGINT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL
);
```

## Pièges courants

- Le schéma contient toutes les données.
- Le schéma change à chaque requête.

## À retenir

- Structure sans données
- Fait évoluer via des migrations
