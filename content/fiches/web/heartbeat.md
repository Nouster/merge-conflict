---
mot: HEARTBEAT
titre: Heartbeat
niveau: 3
voir_aussi: [WEBSOCKET, TIMEOUT, SSE]
docs:
  - titre: "MDN – Écrire des serveurs WebSocket : ping et pong"
    url: https://developer.mozilla.org/fr/docs/Web/API/WebSockets_API/Writing_WebSocket_servers
defis:
  - affirmation: "Une connexion silencieuse reste ouverte indéfiniment."
    reponse: faux
    explication: "Les proxys coupent les connexions inactives."
    phrase: "Les proxys coupent les connexions silencieuses ; le heartbeat les garde ouvertes."
  - affirmation: "Sans heartbeat, on peut croire un client connecté alors qu'il est parti."
    reponse: vrai
    explication: "Une coupure n'est pas toujours signalée."
    phrase: "Sans heartbeat, on peut croire connecté un client parti."
---

## Définition

Un **heartbeat** (battement de cœur) est un petit message envoyé **régulièrement** pour prouver que la connexion est **vivante**. Il empêche les proxys de couper une connexion silencieuse, et permet de détecter un client disparu sans prévenir.

## Analogie

Le « tu m'entends ? » régulier pendant un appel dans un tunnel.

## En pratique

```javascript
const ws = new WebSocket("wss://exemple.fr/chat");
setInterval(() => ws.send(JSON.stringify({ type: "ping" })), 25000);
```

## Pièges courants

- Laisser une WebSocket muette pendant des minutes, puis s'étonner qu'elle soit coupée.
- Envoyer un heartbeat chaque seconde à des milliers de clients.

## À retenir

- Les proxys coupent les connexions silencieuses ; le heartbeat les garde ouvertes.
- Sans heartbeat, on peut croire connecté un client parti.
