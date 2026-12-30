---
mot: RABBIT
titre: "RabbitMQ"
niveau: 3
voir_aussi: ["BROKER", "TASK"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "RabbitMQ route les messages via des échanges et des files."
    reponse: vrai
    explication: "Les échanges décident dans quelle file aller."
    phrase: "Protocole AMQP"
  - affirmation: "RabbitMQ n'a pas de notion de file d'attente."
    reponse: faux
    explication: "Les files sont au cœur de son fonctionnement."
    phrase: "Le confondre avec Kafka : ici, un message lu et confirmé quitte la file."
---

## Définition

Courtier de **messages open source** qui implémente le protocole AMQP.

## Analogie

Comme un standard téléphonique qui relie chaque appel au bon poste.

## En pratique

```properties
spring.rabbitmq.host=localhost # serveur RabbitMQ
spring.rabbitmq.port=5672
```

## Pièges courants

- Le confondre avec Kafka : ici, un message lu et confirmé quitte la file.
- Croire qu'il exige Spring : il a des clients pour de nombreux langages.

## À retenir

- Protocole AMQP
- Échanges et files
