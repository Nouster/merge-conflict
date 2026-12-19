---
mot: DEVTOOLS
titre: DevTools
niveau: 1
voir_aussi: [STARTER, MAVEN, APPLICATION]
docs:
  - titre: Spring Boot – Developer Tools
    url: https://docs.spring.io/spring-boot/reference/using/devtools.html
defis:
  - affirmation: "DevTools est fait pour la production."
    reponse: faux
    explication: "Il est réservé au développement."
    phrase: "L'embarquer en production : il est exclu du jar final par Boot."
  - affirmation: "DevTools redémarre l'application quand une classe change."
    reponse: vrai
    explication: "Rapide, car il ne relance que ton code."
    phrase: "Redémarrage automatique en développement."
---

## Définition

**DevTools** est une dépendance de confort qui **redémarre l'application dès qu'une classe change**. Elle s'ajoute en développement et disparaît du jar final.

## Analogie

Un assistant qui range l'atelier dès que tu poses un outil.

## En pratique

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-devtools</artifactId>
    <optional>true</optional>
</dependency>
```

## Pièges courants

- L'embarquer en production : il est exclu du jar final par Boot.
- S'étonner qu'un changement de dépendance ne recharge rien : il faut un vrai redémarrage.

## À retenir

- Redémarrage automatique en développement.
- Jamais en production.
