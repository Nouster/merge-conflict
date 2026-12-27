---
mot: RABBITMQ
titre: "Courtier de messages open source"
niveau: 3
voir_aussi: [AMQP, QUEUE, ACK]
docs:
  - titre: "RabbitMQ – documentation"
    url: https://www.rabbitmq.com/docs/
defis:
  - affirmation: "La console d'administration de RabbitMQ écoute par défaut sur le port 15672, distinct du port AMQP 5672."
    reponse: vrai
    explication: "Le port 5672 sert au protocole AMQP ; la console de gestion a son propre port."
    phrase: "Croire qu'une file durable suffit : les messages doivent aussi être marqués persistants pour survivre à un redémarrage."
  - affirmation: "Un message persistant est perdu quand le broker redémarre, quoi qu'il arrive."
    reponse: faux
    explication: "Un message persistant dans une file durable survit au redémarrage du broker."
    phrase: "Confondre le port AMQP 5672 avec la console d'administration, qui écoute par défaut sur 15672."
---

## Définition

Un **courtier de messages** (broker) reçoit, stocke et distribue des messages entre applications, selon le protocole AMQP. Il est écrit en Erlang et gère des files durables.

## Analogie

Une poste de quartier : elle reçoit les lettres, les range dans la boîte du bon destinataire et attend qu'il les récupère.

## En pratique

```bash
rabbitmqctl list_queues name messages
rabbitmq-plugins enable rabbitmq_management
```

## Pièges courants

- Croire qu'une file durable suffit : les messages doivent aussi être marqués persistants pour survivre à un redémarrage.
- Confondre le port AMQP 5672 avec la console d'administration, qui écoute par défaut sur 15672.

## À retenir

- Un broker reçoit, stocke et distribue les messages entre applications.
- Le plugin de gestion expose une console web et une API HTTP.
