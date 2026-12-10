---
mot: TOMCAT
titre: Tomcat
niveau: 2
voir_aussi: [CONTROLEUR, PORT, HTTP]
docs:
  - titre: Apache Tomcat
    url: https://tomcat.apache.org/
defis:
  - affirmation: "Il faut installer Tomcat à part pour lancer une application Spring Boot."
    reponse: faux
    explication: "Il est embarqué dans le JAR."
    phrase: "Spring Boot embarque Tomcat : `java -jar` suffit."
  - affirmation: "On change le port de Tomcat dans la configuration Spring Boot."
    reponse: vrai
    explication: "`server.port`."
    phrase: "Le port se règle avec `server.port`."
---

## Définition

**Tomcat** est un serveur web Java : il écoute un **port**, reçoit les requêtes HTTP et les passe à l'application. Spring Boot l'**embarque** par défaut : un simple `java -jar` démarre le serveur et l'appli ensemble, sur le port 8080.

## Analogie

Le moteur livré avec la voiture : on n'achète pas l'un sans l'autre.

## En pratique

```yaml
# application.yml
server:
  port: 8081
```

## Pièges courants

- Lancer deux applis sur le même port 8080 et chercher pourquoi la seconde échoue.
- Déployer un JAR Spring Boot dans un Tomcat séparé sans adapter le projet.

## À retenir

- Spring Boot embarque Tomcat : `java -jar` suffit.
- Le port se règle avec `server.port`.
