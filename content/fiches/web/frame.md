---
mot: FRAME
titre: Trame WebSocket
niveau: 3
voir_aussi: [WEBSOCKET, HEARTBEAT, STOMP]
docs:
  - titre: MDN – Écrire des serveurs WebSocket
    url: https://developer.mozilla.org/fr/docs/Web/API/WebSockets_API/Writing_WebSocket_servers
defis:
  - affirmation: "Une WebSocket n'envoie que du texte."
    reponse: faux
    explication: "Elle envoie aussi du binaire."
    phrase: "Une WebSocket transporte du texte et du binaire."
  - affirmation: "Ping et pong sont des trames de contrôle."
    reponse: vrai
    explication: "Elles vérifient la connexion."
    phrase: "Ping, pong et close sont des trames de contrôle."
---

## Définition

Une **trame** (frame) est l'unité de message d'une WebSocket. Il y en a de **données** (texte ou binaire) et de **contrôle** (`ping`, `pong`, `close`). Un long message peut être découpé en plusieurs trames.

## Analogie

Les wagons d'un train : certains portent des voyageurs, d'autres servent à la manœuvre.

## En pratique

```javascript
const ws = new WebSocket("wss://exemple.fr/flux");
ws.binaryType = "arraybuffer";
ws.onmessage = (e) => console.log(typeof e.data === "string" ? "texte" : "binaire");
```

## Pièges courants

- Encoder des images en texte pour les faire passer alors que le binaire est prévu.
- Ignorer les trames `close` et laisser des connexions à moitié fermées.

## À retenir

- Une WebSocket transporte du texte et du binaire.
- Ping, pong et close sont des trames de contrôle.
