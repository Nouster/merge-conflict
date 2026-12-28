---
mot: MONITORING
titre: "Monitoring"
niveau: 3
voir_aussi: ["GRAFANA", "PROBES"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Actuator peut limiter les endpoints exposés via include."
    reponse: vrai
    explication: "La clé exposure.include liste ceux à ouvrir."
    phrase: "Métriques, logs et traces se complètent"
  - affirmation: "Exposer tous les endpoints Actuator est toujours recommandé."
    reponse: faux
    explication: "Il faut n'ouvrir que les endpoints utiles."
    phrase: "N'exposer que les endpoints utiles"
---

## Définition

Surveillance continue de l'application : **métriques, logs et traces** permettent de détecter une panne avant les utilisateurs. Actuator expose ces données via `management`.

## Analogie

Le tableau de bord et les voyants d'une voiture, qui signalent un problème avant la panne.

## En pratique

```yaml
management:
  endpoints:
    web:
      exposure:
        include: health,metrics # endpoints exposés
```

## Pièges courants

- Croire qu'il remplace les tests : il constate les problèmes en production.
- Exposer tous les endpoints : certains révèlent des données sensibles.

## À retenir

- Métriques, logs et traces se complètent
- N'exposer que les endpoints utiles
