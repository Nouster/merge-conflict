---
mot: EXPOSURE
titre: Exposure
niveau: 3
voir_aussi: [ACTUATOR, HEALTH, ENVIRONNEMENT]
docs:
  - titre: Spring Boot – Exposing Endpoints
    url: https://docs.spring.io/spring-boot/reference/actuator/endpoints.html#actuator.endpoints.exposing
defis:
  - affirmation: "Par défaut, tous les endpoints Actuator sont visibles par HTTP."
    reponse: faux
    explication: "Par défaut, seul `health` l'est."
    phrase: "Tout exposer avec `*` en production : `env` et `heapdump` révèlent des secrets."
  - affirmation: "`include=*` expose tous les endpoints."
    reponse: vrai
    explication: "À éviter en production sans protection."
    phrase: "`*` est dangereux sans protection."
---

## Définition

L'**exposure** **choisit quels endpoints Actuator sont visibles par HTTP** : `management.endpoints.web.exposure.include=health,info`. Par défaut, seul `health` est visible.

## Analogie

Les vitrines d'un magasin : on décide ce qu'on montre à la rue.

## En pratique

```properties
management.endpoints.web.exposure.include=health,info,metrics
management.endpoints.web.exposure.exclude=env
```

## Pièges courants

- Tout exposer avec `*` en production : `env` et `heapdump` révèlent des secrets.
- Compter sur la sécurité par défaut : elle ne protège rien si les endpoints ne sont pas sécurisés.

## À retenir

- Liste blanche des endpoints visibles.
- `*` est dangereux sans protection.
