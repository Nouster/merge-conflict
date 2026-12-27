---
mot: "PAYLOAD"
titre: "Charge utile"
niveau: 2
voir_aussi: [DELIVERY, ENDPOINT]
docs:
  - titre: "Documentation GitHub – Charge utile"
    url: https://docs.github.com/en/webhooks/webhook-events-and-payloads
defis:
  - affirmation: "Un payload reçu vient forcément de GitHub."
    reponse: faux
    explication: "Il faut vérifier la signature."
    phrase: "Faire confiance à un payload sans vérifier sa signature."
  - affirmation: "Un workflow lit le payload dans `github.event`."
    reponse: vrai
    explication: "Il décrit l'événement."
    phrase: "Il décrit l'événement."
---

## Définition

Le **payload** est le **contenu** envoyé avec un événement, souvent en JSON.

## Analogie

La lettre à l'intérieur de l'enveloppe.

## En pratique

```bash
gh api repos/ada/projet/hooks
```

## Pièges courants

- Faire confiance à un payload sans vérifier sa signature.
- L'injecter tel quel dans un script.

## À retenir

- Il décrit l'événement.
- Sa signature prouve son origine.
