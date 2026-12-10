---
mot: RAPPEL
titre: URL de rappel
niveau: 3
voir_aussi: [WEBHOOK, ACCEPTED, IDEMPOTENT]
docs:
  - titre: Stripe – Webhooks
    url: https://docs.stripe.com/webhooks
defis:
  - affirmation: "Le serveur appelle l'URL de rappel une seule fois, garantie."
    reponse: faux
    explication: "Il peut la rappeler en cas d'échec."
    phrase: "L'appel de rappel peut être répété : on le traite de façon idempotente."
  - affirmation: "Une URL de rappel doit vérifier qui l'appelle."
    reponse: vrai
    explication: "Signature ou secret partagé."
    phrase: "L'URL de rappel doit vérifier qui l'appelle."
---

## Définition

Une **URL de rappel** (callback) est une adresse **fournie par le client**, que le serveur appellera quand un traitement long sera **fini**. L'appel peut être répété en cas d'échec : le client doit donc le traiter de façon idempotente et vérifier sa **signature**.

## Analogie

Laisser son numéro au garage : « appelez-moi quand la voiture est prête ».

## En pratique

```http
POST /exports HTTP/1.1
Content-Type: application/json

{"format": "csv", "rappel": "https://client.exemple.fr/exports/fini"}
```

## Pièges courants

- Traiter deux fois le même rappel reçu en double.
- Accepter n'importe quel appel sur l'URL de rappel sans vérifier la signature.

## À retenir

- L'appel de rappel peut être répété : on le traite de façon idempotente.
- L'URL de rappel doit vérifier qui l'appelle.
