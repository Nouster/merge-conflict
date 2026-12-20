---
mot: HIBERNATE
titre: Hibernate
niveau: 1
voir_aussi: [JPA, ORM, ENTITY, DATASOURCE]
docs:
  - titre: Hibernate ORM
    url: https://hibernate.org/orm/
defis:
  - affirmation: "Hibernate est une base de données."
    reponse: faux
    explication: "C'est une bibliothèque qui parle à la base."
    phrase: "Croire qu'il remplace JPA : il en est une implémentation."
  - affirmation: "Hibernate est le fournisseur JPA que Boot utilise par défaut."
    reponse: vrai
    explication: "`spring-boot-starter-data-jpa` l'amène."
    phrase: "Il écrit le SQL à ta place."
---

## Définition

**Hibernate** est le **fournisseur JPA le plus courant** : il lit tes entités et écrit les requêtes SQL à ta place. Avec Spring Boot, il arrive avec `spring-boot-starter-data-jpa`.

## Analogie

Un traducteur de salle : tu parles Java, la base répond en SQL, lui fait passer chaque phrase.

## En pratique

```properties
spring.jpa.show-sql=true            # affiche le SQL qu'il écrit
spring.jpa.hibernate.ddl-auto=none  # ne touche pas aux tables
```

## Pièges courants

- Croire qu'il remplace JPA : il en est une implémentation.
- Ne jamais regarder le SQL généré : un code lent s'y repère vite.

## À retenir

- Il écrit le SQL à ta place.
- Fournisseur JPA par défaut de Boot.
