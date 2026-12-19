---
mot: EMBARQUE
titre: Serveur embarqué
niveau: 1
voir_aussi: [TOMCAT, APPLICATION, SPRINGBOOT]
docs:
  - titre: Spring Boot – Embedded Web Servers
    url: https://docs.spring.io/spring-boot/how-to/webserver.html
defis:
  - affirmation: "Un serveur embarqué se lance en déposant le jar dans un serveur installé à part."
    reponse: faux
    explication: "C'est l'inverse : le serveur est dans le jar."
    phrase: "Chercher un serveur à installer sur la machine : avec Boot, il est déjà dans le jar."
  - affirmation: "Avec un serveur embarqué, `java -jar app.jar` suffit pour lancer l'application."
    reponse: vrai
    explication: "Il n'y a rien d'autre à installer."
    phrase: "Le serveur voyage avec l'application."
---

## Définition

Un serveur **embarqué** est **livré dans le programme lui-même** : l'application démarre son propre serveur web, sans installation séparée.

## Analogie

Un camping-car : la cuisine est dedans, pas besoin de chercher un restaurant.

## En pratique

```bash
mvn package
java -jar target/demo-0.0.1.jar   # le serveur démarre avec l'appli
```

## Pièges courants

- Chercher un serveur à installer sur la machine : avec Boot, il est déjà dans le jar.
- Croire qu'il est moins « vrai » qu'un serveur externe : c'est le même moteur.

## À retenir

- Le serveur voyage avec l'application.
- Un jar suffit pour déployer.
