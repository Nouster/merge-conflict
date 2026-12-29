---
mot: WEBHOOK
titre: Webhook
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Webhook
  url: https://docs.github.com/en/webhooks/about-webhooks
defis:
- affirmation: Avec un webhook, c'est le service qui appelle votre application.
  reponse: vrai
  explication: Un récepteur de webhook doit vérifier l'origine de l'appel.
  phrase: Un récepteur de webhook doit vérifier l'origine de l'appel.
- affirmation: Tout appel reçu sur l'URL d'un webhook est digne de confiance.
  reponse: faux
  explication: Vérifier la signature envoyée par le service.
  phrase: 'Faire confiance à tout appel reçu : vérifier la signature envoyée par le service.'
---

## Définition

Un webhook est **un appel HTTP qu'un service envoie à votre URL quand un événement survient**. Il évite d'interroger l'API en boucle.

## Analogie

La sonnette à la porte, au lieu d'aller voir toutes les minutes si le facteur est là.

## En pratique

```javascript
import { createServer } from 'node:http';
createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/webhook') { // le service appelle cette URL
    res.writeHead(204).end();
  } else res.writeHead(404).end();
}).listen(3000);
```

## Pièges courants

- Faire confiance à tout appel reçu : vérifier la signature envoyée par le service.
- Faire un long traitement avant de répondre : accuser réception vite puis traiter en tâche de fond.

## À retenir

- Un récepteur de webhook doit vérifier l'origine de l'appel.
- Le récepteur doit répondre vite et tolérer les doublons.
