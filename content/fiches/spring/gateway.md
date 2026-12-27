---
mot: GATEWAY
titre: "Spring Cloud Gateway"
niveau: 3
voir_aussi: ["DERIVED", "OUTAGE"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Spring Cloud Gateway route les requêtes selon des prédicats."
    reponse: vrai
    explication: "Par exemple Path=/users/** envoie vers un service."
    phrase: "Routage par prédicats"
  - affirmation: "La passerelle stocke les données métier de chaque service."
    reponse: faux
    explication: "Elle transmet seulement les requêtes."
    phrase: "La passerelle remplace chaque microservice"
---

## Définition

Passerelle qui reçoit toutes les requêtes et les **route** vers le bon microservice.

## Analogie

Comme la réception d'un immeuble : elle oriente chaque visiteur vers le bon étage.

## En pratique

```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: users
          uri: http://localhost:8081
```

## Pièges courants

- La passerelle remplace chaque microservice
- Les routes se déclarent seulement dans le code

## À retenir

- Routage par prédicats
- Une route = un id, une uri, des prédicats
