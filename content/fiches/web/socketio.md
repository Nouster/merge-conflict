---
mot: SOCKETIO
titre: "SOCKETIO : WebSocket avec événements et rooms"
niveau: 3
voir_aussi: [ROOM, EMIT]
docs:
  - titre: "Socket.IO – documentation officielle"
    url: https://socket.io/docs/v4/
defis:
  - affirmation: "Socket.IO exige une bibliothèque côté client et côté serveur."
    reponse: vrai
    explication: "Son protocole est propre, un client WebSocket natif ne peut pas le parler."
    phrase: "Client et serveur doivent tous deux utiliser Socket.IO."
  - affirmation: "Socket.IO n'utilise jamais le long-polling HTTP."
    reponse: faux
    explication: "Il peut repasser en long-polling si WebSocket est bloqué."
    phrase: "Croire que Socket.IO passe toujours en WebSocket : il peut retomber sur du long-polling HTTP."
---

## Définition

**Socket.IO** est une bibliothèque JavaScript qui ajoute au-dessus de WebSocket des événements nommés, des rooms et une reconnexion automatique. Client et serveur doivent utiliser Socket.IO tous les deux : ce n'est pas du WebSocket brut.

## Analogie

Un talkie-walkie avec des noms de groupes : la liaison radio reste la même, mais chaque message part vers un groupe précis.

## En pratique

```javascript
import { io } from 'socket.io-client';
const socket = io('https://exemple.fr');
socket.emit('message', 'bonjour');
```

## Pièges courants

- Connecter un client WebSocket natif à un serveur Socket.IO : le handshake échoue, ce sont deux protocoles différents.
- Croire que Socket.IO passe toujours en WebSocket : il peut retomber sur du long-polling HTTP.

## À retenir

- Socket.IO ajoute événements nommés, rooms et reconnexion au-dessus de WebSocket.
- Client et serveur doivent tous deux utiliser Socket.IO.
