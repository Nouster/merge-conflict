---
mot: DATASOURCE
titre: DataSource
niveau: 1
voir_aussi: [HIBERNATE, JPA, PROPERTIES]
docs:
  - titre: Spring Boot – SQL Databases
    url: https://docs.spring.io/spring-boot/reference/data/sql.html
defis:
  - affirmation: "Une DataSource contient les données de la base."
    reponse: faux
    explication: "Elle ouvre des connexions vers la base."
    phrase: "Mettre le mot de passe de production dans le dépôt : on passe par l'environnement."
  - affirmation: "Boot configure la DataSource depuis `spring.datasource.url`."
    reponse: vrai
    explication: "URL, utilisateur, mot de passe."
    phrase: "Elle donne accès à la base, elle ne la contient pas."
---

## Définition

Une **DataSource** est l'**objet qui fournit des connexions à la base**, souvent via un pool. Boot la crée à partir des clés `spring.datasource.*`.

## Analogie

Le standard d'un guichet : il ne contient pas l'argent, il te met en relation avec la caisse.

## En pratique

```properties
spring.datasource.url=jdbc:h2:mem:test
spring.datasource.username=sa
spring.datasource.password=
```

## Pièges courants

- Mettre le mot de passe de production dans le dépôt : on passe par l'environnement.
- Se tromper d'URL JDBC : la connexion échoue au démarrage.

## À retenir

- Elle donne accès à la base, elle ne la contient pas.
- Réglée par `spring.datasource.*`.
