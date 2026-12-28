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
    phrase: "Le confondre avec les données : il décrit les tables, pas leur contenu."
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

- Le confondre avec les données : il décrit les tables, pas leur contenu.
- Le modifier à la main : un script de migration garde la trace.

## À retenir

- Structure sans données
- Fait évoluer via des migrations
