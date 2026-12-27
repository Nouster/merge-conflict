---
mot: MONITOR
titre: "Surveillance"
niveau: 1
voir_aussi: ["INFO", "ACTIVE"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Actuator expose des endpoints de santé et de métriques."
    reponse: vrai
    explication: "Ils se consultent en HTTP une fois exposés."
    phrase: "Surveiller = observer en continu"
  - affirmation: "La surveillance corrige automatiquement les bugs."
    reponse: faux
    explication: "Elle observe, elle ne corrige pas."
    phrase: "Une application surveillée ne peut pas tomber en panne."
---

## Définition

**Surveiller** une application consiste à lire en continu son état et ses métriques, par exemple avec Actuator.

## Analogie

Comme le tableau de bord d'une voiture qui affiche vitesse et carburant.

## En pratique

```properties
# expose les endpoints de suivi
management.endpoints.web.exposure.include=health,metrics
```

## Pièges courants

- Une application surveillée ne peut pas tomber en panne.
- Il suffit de lire les logs une seule fois.

## À retenir

- Surveiller = observer en continu
- Actuator expose les données
