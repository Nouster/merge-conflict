---
mot: KAFKA
titre: "Apache Kafka"
niveau: 3
voir_aussi: ["TOPIC", "OFFSET"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Un message lu dans Kafka n'est pas supprimé immédiatement."
    reponse: vrai
    explication: "Il reste dans le journal jusqu'à expiration de la rétention."
    phrase: "Les messages restent selon la rétention"
  - affirmation: "Kafka supprime chaque message dès qu'un consommateur le lit."
    reponse: faux
    explication: "C'est la rétention, pas la lecture, qui décide."
    phrase: "Croire qu'un message lu est supprimé : il reste jusqu'à la fin de sa durée de conservation."
---

## Définition

Plateforme de **streaming d'événements** qui stocke les messages dans un journal découpé en partitions.

## Analogie

Comme le registre d'une poste : chaque envoi est noté et reste consultable.

## En pratique

```properties
# adresse du cluster
spring.kafka.bootstrap-servers=localhost:9092
spring.kafka.consumer.group-id=commandes
```

## Pièges courants

- Croire qu'un message lu est supprimé : il reste jusqu'à la fin de sa durée de conservation.
- Oublier le groupe de consommateurs : c'est lui qui retient où la lecture s'est arrêtée.

## À retenir

- Les messages restent selon la rétention
- Un groupe se partage les partitions
