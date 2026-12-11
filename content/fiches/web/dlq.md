---
mot: DLQ
titre: File des messages morts
niveau: 3
voir_aussi: [POISON, QUEUE, LECTEUR]
docs:
  - titre: AWS – Files d'attente de lettres mortes
    url: https://docs.aws.amazon.com/fr_fr/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html
defis:
  - affirmation: "Les messages d'une DLQ sont supprimés automatiquement."
    reponse: faux
    explication: "Ils attendent qu'on les examine."
    phrase: "Les messages d'une DLQ attendent qu'on les examine."
  - affirmation: "Une DLQ qui grossit est un signal d'alerte."
    reponse: vrai
    explication: "Quelque chose échoue en boucle."
    phrase: "Une DLQ qui grossit signale un échec en boucle."
---

## Définition

La **DLQ** (dead letter queue, file des messages morts) reçoit les messages qu'on n'a **pas pu traiter** après plusieurs tentatives. Ils n'y bloquent plus les autres et **attendent** qu'un humain les examine, les corrige ou les rejoue.

## Analogie

Le bureau des lettres non distribuables de la poste.

## En pratique

```bash
rabbitmqadmin declare queue name=commandes.dlq durable=true
```

## Pièges courants

- Créer une DLQ et ne jamais la surveiller.
- Rejouer les messages de la DLQ sans avoir corrigé la cause.

## À retenir

- Les messages d'une DLQ attendent qu'on les examine.
- Une DLQ qui grossit signale un échec en boucle.
