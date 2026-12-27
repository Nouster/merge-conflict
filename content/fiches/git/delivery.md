---
mot: "DELIVERY"
titre: "Livraison d'un webhook"
niveau: 2
voir_aussi: [PAYLOAD, ENDPOINT]
docs:
  - titre: "Documentation GitHub – Livraison d'un webhook"
    url: https://docs.github.com/en/webhooks/testing-and-troubleshooting-webhooks/viewing-webhook-deliveries
defis:
  - affirmation: "Un envoi raté est perdu sans trace."
    reponse: faux
    explication: "Il est consigné."
    phrase: "Ne pas regarder la réponse quand rien ne se passe."
  - affirmation: "La réponse du serveur est affichée."
    reponse: vrai
    explication: "Chaque envoi est consultable."
    phrase: "Chaque envoi est consultable."
---

## Définition

Une **delivery** est **un envoi** de webhook, avec sa réponse.

## Analogie

L'accusé de réception d'un colis.

## En pratique

```bash
gh api repos/ada/projet/hooks/1/deliveries
```

## Pièges courants

- Ne pas regarder la réponse quand rien ne se passe.
- Répondre trop lentement à l'envoi.

## À retenir

- Chaque envoi est consultable.
- Il peut être rejoué.
