---
mot: TOMCAT
titre: Tomcat
niveau: 1
voir_aussi: [EMBARQUE, PORT, STARTER]
docs:
  - titre: Spring Boot – Embedded Web Servers
    url: https://docs.spring.io/spring-boot/how-to/webserver.html
defis:
  - affirmation: "Tomcat est le seul serveur possible avec Spring Boot."
    reponse: faux
    explication: "Jetty ou Undertow peuvent le remplacer."
    phrase: "Croire qu'il faut l'installer : il est déjà dans le jar."
  - affirmation: "Tomcat reçoit les requêtes HTTP et les passe au code de l'application."
    reponse: vrai
    explication: "C'est son travail de serveur web."
    phrase: "**Tomcat** est un **serveur web Java** : il écoute le réseau, reçoit les requêtes HTTP et les passe au code de l'application. Boot l'embarque par défaut."
---

## Définition

**Tomcat** est un **serveur web Java** : il écoute le réseau, reçoit les requêtes HTTP et les passe au code de l'application. Boot l'embarque par défaut.

## Analogie

Un standard téléphonique : il reçoit les appels et les transfère au bon service.

## En pratique

```text
Tomcat started on port 8080 (http)
Started DemoApplication in 1.9 seconds
```

## Pièges courants

- Croire qu'il faut l'installer : il est déjà dans le jar.
- Le confondre avec l'application : c'est le serveur qui l'héberge.

## À retenir

- Serveur web Java, par défaut dans Boot.
- Il écoute le port 8080 sauf réglage contraire.
