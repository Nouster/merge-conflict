---
mot: BROKER
titre: Broker de messages
niveau: 3
voir_aussi: [MESSAGERIE, QUEUE, AMQP]
docs:
  - titre: RabbitMQ – Documentation
    url: https://www.rabbitmq.com/docs
defis:
  - affirmation: "Le broker exécute le traitement des messages."
    reponse: faux
    explication: "Il les reçoit, les stocke et les distribue."
    phrase: "Le broker reçoit, stocke et distribue ; il ne traite pas les messages."
  - affirmation: "Le broker découple émetteur et destinataire."
    reponse: vrai
    explication: "Ils ne se connaissent pas."
    phrase: "Il découple émetteur et destinataire."
---

## Définition

Le **broker** est le **serveur intermédiaire** d'une messagerie : il reçoit les messages des producteurs, les **stocke** et les **distribue** aux lecteurs. Émetteur et destinataire ne se connaissent pas. RabbitMQ et Kafka sont des brokers.

## Analogie

Le bureau de poste : il reçoit, garde et distribue, sans écrire ni lire les lettres.

## En pratique

```bash
docker run -d -p 5672:5672 -p 15672:15672 rabbitmq:3-management
```

## Pièges courants

- Mettre de la logique métier dans le broker.
- Avoir un seul broker sans réplique pour des messages critiques.

## À retenir

- Le broker reçoit, stocke et distribue ; il ne traite pas les messages.
- Il découple émetteur et destinataire.
