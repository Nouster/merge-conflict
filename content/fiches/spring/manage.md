---
mot: MANAGE
titre: "Actuator"
niveau: 1
voir_aussi: ["CONFIG", "SERVER"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Spring Boot Actuator expose des points de surveillance de l'application."
    reponse: vrai
    explication: "Il fournit des endpoints comme health."
    phrase: "Actuator surveille"
  - affirmation: "Actuator remplace la base de données de l'application."
    reponse: faux
    explication: "Il sert à surveiller, pas à stocker les données."
    phrase: "Actuator est activé sans configuration"
---

## Définition

Module qui **expose** des points de terminaison pour surveiller et piloter l'application.

## Analogie

Comme le tableau de bord d'une voiture qui affiche l'état du moteur.

## En pratique

```properties
management.endpoints.web.exposure.include=health # expose la santé
```

## Pièges courants

- Actuator est activé sans configuration
- Tous les points sont exposés par défaut

## À retenir

- Actuator surveille
- Les points s'exposent au choix
