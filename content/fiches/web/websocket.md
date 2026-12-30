---
mot: WEBSOCKET
titre: WebSocket
niveau: 3
voir_aussi: []
docs:
- titre: Documentation WebSocket
  url: https://developer.mozilla.org/fr/docs/Web/API/WebSockets_API
defis:
- affirmation: Le serveur peut envoyer un message sans requête préalable du client.
  reponse: vrai
  explication: La connexion doit être ouverte avant tout envoi.
  phrase: La connexion doit être ouverte avant tout envoi.
- affirmation: Une connexion WebSocket coupée se rétablit toute seule.
  reponse: faux
  explication: Il faut la coder après l'événement close.
  phrase: 'Croire que la reconnexion est automatique : il faut la coder après l''événement close.'
---

## Définition

WebSocket est **un protocole qui garde une connexion ouverte dans les deux sens**. Le serveur peut pousser des messages sans attendre une demande.

## Analogie

Un appel téléphonique qui reste en ligne, contrairement à un échange de lettres.

## En pratique

```javascript
const ws = new WebSocket('wss://exemple.com/chat'); // connexion persistante
ws.addEventListener('open', () => ws.send('Salut'));
ws.addEventListener('message', (e) => console.log(e.data));
```

## Pièges courants

- Croire que la reconnexion est automatique : il faut la coder après l'événement close.
- Envoyer dès la création de l'objet : attendre l'événement open.

## À retenir

- La connexion doit être ouverte avant tout envoi.
- L'adresse sécurisée commence par wss.
