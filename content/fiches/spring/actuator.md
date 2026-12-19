---
mot: ACTUATOR
titre: Actuator
niveau: 1
voir_aussi: [ENDPOINT, LOGGER, PORT]
docs:
  - titre: Spring Boot – Actuator
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Tous les endpoints d'Actuator sont ouverts sur le web par défaut."
    reponse: faux
    explication: "Seul `health` l'est."
    phrase: "Tout ouvrir en production : certains endpoints révèlent des détails sensibles."
  - affirmation: "`/actuator/health` indique si l'application va bien."
    reponse: vrai
    explication: "Il répond `UP` ou `DOWN`."
    phrase: "Santé et métriques par URL."
---

## Définition

**Actuator** est un module qui **expose l'état de l'application** par des URL : santé, métriques, configuration. On l'ajoute avec `spring-boot-starter-actuator`.

## Analogie

Le tableau de bord d'une voiture : témoins d'huile, de moteur, de vitesse, sans ouvrir le capot.

## En pratique

```properties
management.endpoints.web.exposure.include=health,info
# GET /actuator/health  ->  {"status":"UP"}
```

## Pièges courants

- Tout ouvrir en production : certains endpoints révèlent des détails sensibles.
- Chercher `/health` sans `/actuator` : le préfixe est obligatoire par défaut.

## À retenir

- Santé et métriques par URL.
- Seul `health` est ouvert d'office.
