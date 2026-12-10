---
mot: LECTEUR
titre: Consommateur de messages
niveau: 3
voir_aussi: [PRODUCTEUR, TOPIC, IDEMPOTENT]
docs:
  - titre: Apache Kafka – API consommateur
    url: https://kafka.apache.org/documentation/#consumerapi
defis:
  - affirmation: "Un lecteur reçoit chaque message une seule fois, toujours."
    reponse: faux
    explication: "Il peut le recevoir deux fois."
    phrase: "Un lecteur peut recevoir un message deux fois : son traitement doit être idempotent."
  - affirmation: "Plusieurs lecteurs d'un même groupe se partagent le travail."
    reponse: vrai
    explication: "Chacun traite une partie des messages."
    phrase: "Les lecteurs d'un même groupe se partagent les messages."
---

## Définition

Un **lecteur** (consommateur) lit les messages d'un topic ou d'une file et les **traite**. Après une panne, il peut recevoir un message **deux fois** : son traitement doit être **idempotent**. Dans un même groupe, plusieurs lecteurs se **partagent** les messages.

## Analogie

Les caissiers d'un supermarché : chaque client passe à une seule caisse, la file avance plus vite à plusieurs.

## En pratique

```bash
kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic commandes-payees --group facturation
```

## Pièges courants

- Débiter deux fois un client parce qu'un message est arrivé en double.
- Confirmer la lecture avant d'avoir fini le traitement et perdre le message en cas de panne.

## À retenir

- Un lecteur peut recevoir un message deux fois : son traitement doit être idempotent.
- Les lecteurs d'un même groupe se partagent les messages.
