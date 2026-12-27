---
mot: METRICS
titre: "Endpoint metrics"
niveau: 3
voir_aussi: [METRIC, ENDPOINT, COUNTER, LATENCY]
docs:
  - titre: "Spring Boot – Metrics"
    url: https://docs.spring.io/spring-boot/reference/actuator/metrics.html
defis:
  - affirmation: "Ces mesures se consultent pendant que l'application tourne."
    reponse: vrai
    explication: "Une mesure se lit dans le temps : on suit son évolution en production."
    phrase: "Une mesure se lit dans le temps, pas sur un seul instant."
  - affirmation: "Une étiquette par identifiant d'utilisateur est sans conséquence."
    reponse: faux
    explication: "Cela multiplie les séries et coûte cher."
    phrase: "Ajouter un identifiant d'utilisateur en étiquette, ce qui crée des milliers de séries."
---

## Définition

Les **metrics** sont les **mesures chiffrées qu'une application expose** pendant qu'elle tourne. Elles permettent de suivre la mémoire, le trafic ou les temps de réponse sans lire les logs.

## Analogie

Le tableau de bord d'une voiture : vitesse, température et carburant se lisent sans ouvrir le capot.

## En pratique

```properties
# expose l'endpoint des mesures sur le web
management.endpoints.web.exposure.include=health,metrics
```

## Pièges courants

- Exposer les endpoints de mesure sur internet sans authentification.
- Ajouter un identifiant d'utilisateur en étiquette, ce qui crée des milliers de séries.

## À retenir

- Spring Boot Actuator les sert sous `/actuator/metrics`.
- Une mesure se lit dans le temps, pas sur un seul instant.
