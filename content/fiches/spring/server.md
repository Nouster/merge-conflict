---
mot: SERVER
titre: "Serveur"
niveau: 1
voir_aussi: ["CLIENT", "CONFIG"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Spring Boot embarque par défaut un serveur Tomcat."
    reponse: vrai
    explication: "Le serveur est intégré au JAR exécutable."
    phrase: "Le serveur écoute un port"
  - affirmation: "Spring Boot exige l'installation d'un serveur Tomcat séparé."
    reponse: faux
    explication: "Tomcat est embarqué par défaut."
    phrase: "Tomcat est embarqué"
---

## Définition

Programme qui **écoute** un port et répond aux requêtes des clients. Tomcat est embarqué dans Spring Boot.

## Analogie

Comme un guichet qui attend les demandes et renvoie les réponses.

## En pratique

```yaml
server:
  port: 8080 # port d'écoute du serveur embarqué
```

## Pièges courants

- Le réduire à une machine : c'est d'abord un programme qui écoute un port.
- En lancer deux sur le même port : le second échoue.

## À retenir

- Le serveur écoute un port
- Tomcat est embarqué
