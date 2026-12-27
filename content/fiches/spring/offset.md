---
mot: OFFSET
titre: "Offset"
niveau: 3
voir_aussi: ["KAFKA", "TOPIC"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "L'offset d'un message est son numéro dans la partition."
    reponse: vrai
    explication: "Il se compte à partir de zéro dans chaque partition."
    phrase: "Numéro par partition"
  - affirmation: "L'offset est le contenu du message stocké."
    reponse: faux
    explication: "C'est sa position dans le journal."
    phrase: "L'offset est le contenu du message"
---

## Définition

**Position** d'un message dans une partition, qui permet de reprendre là où on s'est arrêté.

## Analogie

Comme le marque-page dans un livre.

## En pratique

```properties
spring.kafka.consumer.auto-offset-reset=earliest # position si aucune n'est sauvegardée
```

## Pièges courants

- L'offset est le contenu du message
- Il revient à zéro à chaque redémarrage

## À retenir

- Numéro par partition
- Sauvegardé pour reprendre
