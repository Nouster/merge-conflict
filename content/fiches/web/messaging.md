---
mot: MESSAGING
titre: "Échange de messages entre services"
niveau: 3
voir_aussi: [AMQP, KAFKA, NATS]
docs:
  - titre: "microservices.io – Messaging"
    url: https://microservices.io/patterns/communication-style/messaging.html
defis:
  - affirmation: "L'émetteur rend la main dès que le broker a reçu le message."
    reponse: vrai
    explication: "Il n'attend pas le traitement par le destinataire."
    phrase: "Croire que l'émetteur attend la fin du traitement : il rend la main dès que le broker a reçu le message."
  - affirmation: "Le destinataire doit toujours répondre directement à l'émetteur."
    reponse: faux
    explication: "Dans ce modèle, la réponse n'est pas immédiate ni obligatoire."
    phrase: "Oublier que la livraison est souvent au moins une fois : le destinataire doit tolérer les doublons."
---

## Définition

Le **messaging** est l'échange asynchrone de messages entre services : l'émetteur dépose un message sur un broker, et le destinataire le traite quand il est prêt, sans attendre de réponse immédiate.

## Analogie

Une boîte aux lettres : on dépose le courrier, le destinataire le relève à son heure.

## En pratique

```javascript
async function demarrer(broker) {
  await broker.publish("commandes", { id: 42 });
  broker.subscribe("commandes", (m) => traiter(m));
}
```

## Pièges courants

- Croire que l'émetteur attend la fin du traitement : il rend la main dès que le broker a reçu le message.
- Oublier que la livraison est souvent au moins une fois : le destinataire doit tolérer les doublons.

## À retenir

- Un broker découple l'émetteur du destinataire.
- Les messages sont traités de façon asynchrone.
