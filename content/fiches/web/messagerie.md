---
mot: MESSAGERIE
titre: Messagerie asynchrone
niveau: 3
voir_aussi: [BROKER, QUEUE, TOPIC]
docs:
  - titre: RabbitMQ – Tutoriels
    url: https://www.rabbitmq.com/tutorials
defis:
  - affirmation: "Avec une messagerie, l'émetteur attend que le destinataire ait fini."
    reponse: faux
    explication: "Il dépose le message et continue."
    phrase: "L'émetteur dépose le message et continue sans attendre."
  - affirmation: "Si le destinataire est arrêté, les messages l'attendent."
    reponse: vrai
    explication: "Le broker les garde."
    phrase: "Si le destinataire est arrêté, les messages l'attendent."
---

## Définition

Une **messagerie** (message broker) transporte des messages **entre services** sans qu'ils s'attendent : l'émetteur dépose, le destinataire lit quand il peut. Si le destinataire est arrêté, les messages **patientent**. Les pics de charge sont lissés.

## Analogie

Une boîte aux lettres : le facteur dépose, on relève quand on rentre.

## En pratique

```bash
# Publier un message dans une file RabbitMQ
rabbitmqadmin publish exchange=amq.default routing_key=commandes payload='{"id":12}'
```

## Pièges courants

- Utiliser une messagerie quand on a besoin d'une réponse immédiate.
- Croire qu'un message déposé est forcément traité une seule fois.

## À retenir

- L'émetteur dépose le message et continue sans attendre.
- Si le destinataire est arrêté, les messages l'attendent.
