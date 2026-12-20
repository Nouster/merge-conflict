---
mot: HEALTH
titre: Health
niveau: 3
voir_aussi: [ACTUATOR, LIVENESS, READINESS]
docs:
  - titre: Spring Boot – Health Endpoint
    url: https://docs.spring.io/spring-boot/reference/actuator/endpoints.html#actuator.endpoints.health
defis:
  - affirmation: "Le statut global est `UP` même si un indicateur est `DOWN`."
    reponse: faux
    explication: "Un seul `DOWN` rend le statut global `DOWN`."
    phrase: "Exposer les détails à tout le monde : on révèle l'infrastructure."
  - affirmation: "Par défaut, `/actuator/health` n'affiche que le statut global."
    reponse: vrai
    explication: "Les détails demandent `show-details`."
    phrase: "Un `DOWN` suffit pour tout déclarer `DOWN`."
---

## Définition

L'endpoint **`/actuator/health`** **résume la santé de l'application** : base, disque, courtier de messages. Chaque indicateur est `UP` ou `DOWN`, et le résultat global suit le plus mauvais.

## Analogie

Un bilan de santé : un seul organe en panne suffit à déclarer le patient malade.

## En pratique

```properties
management.endpoint.health.show-details=when-authorized
management.endpoints.web.exposure.include=health
```

## Pièges courants

- Exposer les détails à tout le monde : on révèle l'infrastructure.
- Mettre un service externe dans la santé « liveness » : une panne tiers redémarre le pod.

## À retenir

- Un `DOWN` suffit pour tout déclarer `DOWN`.
- Détails réservés aux utilisateurs autorisés.
