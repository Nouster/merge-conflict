---
mot: SQL
titre: "SQL"
niveau: 1
voir_aussi: ["DIALECT", "SCHEMA"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "SELECT fait partie du langage SQL."
    reponse: vrai
    explication: "C'est une instruction de lecture."
    phrase: "Langage des bases relationnelles"
  - affirmation: "SQL est un framework Java."
    reponse: faux
    explication: "C'est un langage de requêtes pour bases relationnelles."
    phrase: "SQL est un moteur de base de données."
---

## Définition

**SQL** est le langage qui permet de lire et modifier les données d'une base relationnelle.

## Analogie

Comme la langue commune que parlent tous les guichets d'une même banque.

## En pratique

```text
-- lit toutes les colonnes d'une table
SELECT * FROM client;
```

## Pièges courants

- SQL est un moteur de base de données.
- SQL ne sert qu'à créer des tables.

## À retenir

- Langage des bases relationnelles
- Chaque moteur a son dialecte
