---
mot: WEB
titre: "Starter web"
niveau: 3
voir_aussi: ["BEANS", "DOMAIN"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Le starter web embarque Tomcat par défaut."
    reponse: vrai
    explication: "Tomcat est le serveur HTTP intégré de la pile web de Boot."
    phrase: "Un starter regroupe des dépendances compatibles"
  - affirmation: "Le starter web ne contient aucune dépendance Spring."
    reponse: faux
    explication: "Il regroupe Spring MVC et Tomcat."
    phrase: "Un starter regroupe des dépendances compatibles"
---

## Définition

Dépendance-raccourci qui ajoute **Tomcat** et **Spring MVC** au projet. Ajoutée au pom, elle fait de l'application un serveur HTTP.

## Analogie

Un kit de démarrage qui fournit tout le nécessaire d'un coup.

## En pratique

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-web</artifactId> <!-- Tomcat + Spring MVC -->
</dependency>
```

## Pièges courants

- Installer un serveur à part : le starter embarque Tomcat.
- Ajouter aussi Tomcat à la main : il est déjà là.

## À retenir

- Un starter regroupe des dépendances compatibles
- spring-boot-starter-web rend l'application accessible en HTTP
