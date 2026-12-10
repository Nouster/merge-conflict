---
mot: AMQP
titre: AMQP
niveau: 3
voir_aussi: [BROKER, QUEUE, MESSAGERIE]
docs:
  - titre: RabbitMQ – AMQP 0-9-1
    url: https://www.rabbitmq.com/tutorials/amqp-concepts
defis:
  - affirmation: "AMQP est un produit."
    reponse: faux
    explication: "C'est un protocole ouvert, utilisé par plusieurs produits."
    phrase: "AMQP est un protocole ouvert, pas un produit."
  - affirmation: "En AMQP, un message passe par un échange avant la file."
    reponse: vrai
    explication: "L'échange choisit la file."
    phrase: "Un message passe par un échange, qui le route vers une file."
---

## Définition

**AMQP** est un **protocole ouvert** de messagerie, utilisé notamment par **RabbitMQ**. Le producteur publie vers un **échange** (exchange), qui route le message vers une ou plusieurs **files** selon des règles. Le lecteur lit la file et confirme chaque message.

## Analogie

Le centre de tri postal : le courrier arrive au centre, qui l'oriente vers la bonne tournée.

## En pratique

```bash
rabbitmqadmin declare queue name=commandes durable=true
rabbitmqadmin declare binding source=amq.direct destination=commandes routing_key=commandes
```

## Pièges courants

- Confondre le protocole AMQP et le produit RabbitMQ.
- Publier vers un échange sans file liée : le message est perdu.

## À retenir

- AMQP est un protocole ouvert, pas un produit.
- Un message passe par un échange, qui le route vers une file.
