---
mot: POSTGRES
titre: "PostgreSQL"
niveau: 3
voir_aussi: ["REDIS", "VAULT"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "PostgreSQL est une base relationnelle open source."
    reponse: vrai
    explication: "Elle stocke des tables liées par des clés."
    phrase: "Tables liées par des clés"
  - affirmation: "PostgreSQL ne gère pas les transactions."
    reponse: faux
    explication: "Elle est transactionnelle (ACID)."
    phrase: "PostgreSQL est une base NoSQL"
---

## Définition

Base de données **relationnelle** libre, fiable et très utilisée avec Spring Data JPA.

## Analogie

Comme un classeur à onglets reliés : chaque table renvoie à une autre par une clé.

## En pratique

```yaml
services:
  db:
    image: postgres:16 # version de la base
```

## Pièges courants

- PostgreSQL est une base NoSQL
- Chaque table a son propre driver

## À retenir

- Tables liées par des clés
- Le driver JDBC s'ajoute au pom
