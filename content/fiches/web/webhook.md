---
mot: WEBHOOK
titre: Webhook
niveau: 3
voir_aussi: [WEBSOCKET, IDEMPOTENT, TIMEOUT]
docs:
  - titre: GitHub Docs – À propos des webhooks
    url: https://docs.github.com/fr/webhooks/about-webhooks
defis:
  - affirmation: "Un webhook n'arrive jamais deux fois."
    reponse: faux
    explication: "L'émetteur le renvoie s'il croit à un échec : il faut ignorer les doublons."
    phrase: "Ne pas prévoir les doublons : le même événement peut arriver deux fois."
  - affirmation: "Il faut vérifier la signature d'un webhook avant d'y croire."
    reponse: vrai
    explication: "N'importe qui peut appeler l'URL."
    phrase: "Vérifier la signature."
---

## Définition

Un **webhook** est un appel HTTP, le plus souvent un POST, qu'un service envoie **à ton URL** quand un événement se produit : paiement réussi, push sur un dépôt, colis livré. C'est l'inverse de l'interrogation en boucle (polling) : le service **te prévient**.

## Analogie

La sonnette : au lieu d'aller voir à la porte toutes les cinq minutes, tu attends que le livreur sonne.

## En pratique

```http
POST /webhooks/paiements HTTP/1.1
Host: monsite.fr
Content-Type: application/json
X-Signature: sha256=9f2c41b7e0

{"evenement": "paiement.reussi", "commande": 42}
```

## Pièges courants

- Croire chaque appel sans vérifier la signature : n'importe qui peut appeler l'URL.
- Faire un long traitement avant de répondre : l'émetteur conclut à un échec et renvoie l'événement.
- Ne pas prévoir les doublons : le même événement peut arriver deux fois.

## À retenir

- Le service t'appelle quand l'événement arrive.
- Vérifier la signature.
- Répondre vite (2xx), traiter ensuite, ignorer les doublons.
