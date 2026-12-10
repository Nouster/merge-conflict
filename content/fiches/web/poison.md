---
mot: POISON
titre: Message empoisonné
niveau: 3
voir_aussi: [DLQ, LECTEUR, QUEUE]
docs:
  - titre: AWS – Files d'attente de lettres mortes
    url: https://docs.aws.amazon.com/fr_fr/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html
defis:
  - affirmation: "Réessayer indéfiniment finit par faire passer un message empoisonné."
    reponse: faux
    explication: "Il échoue à chaque fois."
    phrase: "Un message empoisonné échoue à chaque tentative."
  - affirmation: "On limite le nombre d'essais avant d'écarter le message."
    reponse: vrai
    explication: "Vers une DLQ."
    phrase: "On limite les essais, puis on l'écarte vers une DLQ."
---

## Définition

Un message **empoisonné** (poison message) fait **échouer** le lecteur à **chaque** tentative : format inattendu, donnée impossible. S'il est remis en tête de file, il bloque tous les suivants. On **limite** les essais puis on l'écarte vers une DLQ.

## Analogie

Une pièce coincée dans un distributeur : tant qu'on ne l'enlève pas, plus rien ne passe.

## En pratique

```json
{ "id": 12, "montant": "douze euros" }
```

## Pièges courants

- Remettre le message en tête de file à l'infini et bloquer tous les suivants.
- Écarter le message sans journaliser la cause de l'échec.

## À retenir

- Un message empoisonné échoue à chaque tentative.
- On limite les essais, puis on l'écarte vers une DLQ.
