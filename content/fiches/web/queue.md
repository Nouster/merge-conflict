---
mot: QUEUE
titre: File d'attente
niveau: 3
voir_aussi: [BROKER, TOPIC, LECTEUR]
docs:
  - titre: RabbitMQ – Files
    url: https://www.rabbitmq.com/docs/queues
defis:
  - affirmation: "Dans une file, chaque message est lu par tous les lecteurs."
    reponse: faux
    explication: "Par un seul."
    phrase: "Dans une file, chaque message est lu par un seul lecteur."
  - affirmation: "Ajouter des lecteurs sur une file répartit le travail."
    reponse: vrai
    explication: "Chacun prend le message suivant."
    phrase: "Ajouter des lecteurs répartit le travail."
---

## Définition

Une **file** (queue) garde les messages dans l'ordre d'arrivée, et chacun est remis à **un seul** lecteur. Ajouter des lecteurs **répartit** le travail. C'est la différence avec un topic, où chaque groupe de lecteurs reçoit tous les messages.

## Analogie

La file d'un guichet : chaque client est servi par un seul employé, le suivant appelle le suivant.

## En pratique

```bash
rabbitmqadmin list queues name messages consumers
```

## Pièges courants

- Utiliser une file quand plusieurs services doivent tous recevoir chaque message.
- Laisser une file grossir sans alerte quand les lecteurs ne suivent plus.

## À retenir

- Dans une file, chaque message est lu par un seul lecteur.
- Ajouter des lecteurs répartit le travail.
