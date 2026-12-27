---
mot: DRIVER
titre: "Pilote JDBC"
niveau: 2
voir_aussi: ["SSO", "PAGE"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Le pilote JDBC doit être présent sur le classpath."
    reponse: vrai
    explication: "Sans lui, la connexion vers la base échoue."
    phrase: "Un pilote par base : PostgreSQL, MySQL, etc."
  - affirmation: "Le pilote JDBC est inclus dans la JVM."
    reponse: faux
    explication: "Il est fourni par l'éditeur de la base, en dépendance."
    phrase: "Le pilote est souvent détecté depuis l'URL : la propriété est facultative."
---

## Définition

Pilote fourni par l'éditeur d'une base, qui traduit les appels **JDBC** en protocole propre à cette base.

## Analogie

Comme un traducteur qui parle la langue spécifique de chaque pays.

## En pratique

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/app
# pilote explicite, souvent inutile : déduit de l'URL
spring.datasource.driver-class-name=org.postgresql.Driver
```

## Pièges courants

- Le pilote est souvent détecté depuis l'URL : la propriété est facultative.
- Le pilote n'est pas la base : il faut aussi le serveur.

## À retenir

- Un pilote par base : PostgreSQL, MySQL, etc.
- Il doit être sur le classpath, via une dépendance Maven.
