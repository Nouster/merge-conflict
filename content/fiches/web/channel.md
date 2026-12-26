---
mot: CHANNEL
titre: "CHANNEL : flux nommé de messages"
niveau: 3
voir_aussi: [ROOM, PUBSUB]
docs:
  - titre: "MDN – BroadcastChannel API"
    url: https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API
defis:
  - affirmation: "Dans un canal de messages, l'émetteur n'a pas besoin de connaître ses destinataires."
    reponse: vrai
    explication: "Le canal sert d'intermédiaire par son nom, ce qui découple émetteur et abonnés."
    phrase: "Un canal est un nom : émetteurs et abonnés se rencontrent par ce nom."
  - affirmation: "Un message envoyé sur un canal sans abonné reste en attente jusqu'à la connexion d'un abonné."
    reponse: faux
    explication: "Sans abonné connecté, le message est perdu : le canal ne stocke rien."
    phrase: "Croire qu'un message envoyé sur un canal reste en attente : sans abonné connecté, il est perdu."
---

## Définition

Un **canal** est un nom auquel on s'abonne pour recevoir des messages : l'émetteur publie sur ce nom sans connaître ses destinataires. Il relie par exemple des onglets via `BroadcastChannel`, ou des clients via Redis.

## Analogie

Une station de radio : tous ceux qui règlent la même fréquence reçoivent l'émission, sans que l'animateur les connaisse.

## En pratique

```javascript
const canal = new BroadcastChannel('news');
canal.onmessage = (e) => console.log(e.data);
canal.postMessage('bonjour');
```

## Pièges courants

- Croire qu'un message envoyé sur un canal reste en attente : sans abonné connecté, il est perdu.
- Confondre un canal avec une connexion : le canal est un nom, pas un lien réseau.

## À retenir

- Un canal est un nom : émetteurs et abonnés se rencontrent par ce nom.
- Pas d'abonné, pas de stockage : le message n'attend personne.
