---
mot: METRICS
titre: "Métriques"
niveau: 1
voir_aussi: ["SEARCH", "COUNT"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Actuator peut exposer les mesures en HTTP."
    reponse: vrai
    explication: "L'endpoint metrics les fournit une fois exposé."
    phrase: "Des chiffres suivis dans le temps"
  - affirmation: "Une mesure est un texte d'erreur."
    reponse: faux
    explication: "C'est une valeur numérique."
    phrase: "Les confondre avec les logs : une métrique est un nombre, un log est un message."
---

## Définition

Les **métriques** sont des valeurs numériques suivies dans le temps, comme le nombre de requêtes ou la mémoire.

## Analogie

Comme le compteur de vitesse et la jauge d'essence d'une voiture.

## En pratique

```properties
# expose les mesures via Actuator
management.endpoints.web.exposure.include=metrics
```

## Pièges courants

- Les confondre avec les logs : une métrique est un nombre, un log est un message.
- Les réserver aux tests : elles servent surtout en production.

## À retenir

- Des chiffres suivis dans le temps
- Exposées par Actuator et Micrometer
