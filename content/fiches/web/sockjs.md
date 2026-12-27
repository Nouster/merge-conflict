---
mot: SOCKJS
titre: "SOCKJS : émulation de WebSocket"
niveau: 3
voir_aussi: [SOCKETIO, OPCODE]
docs:
  - titre: "SockJS – site officiel"
    url: https://sockjs.org/
defis:
  - affirmation: "SockJS choisit un transport de repli quand WebSocket n'est pas disponible."
    reponse: vrai
    explication: "La bibliothèque bascule sur d'autres transports HTTP selon le réseau."
    phrase: "SockJS imite l'API WebSocket avec des transports de repli."
  - affirmation: "Un client SockJS peut dialoguer avec un serveur WebSocket natif sans adaptation."
    reponse: faux
    explication: "SockJS a son propre protocole, qu'un serveur WebSocket brut ne parle pas."
    phrase: "Croire qu'un serveur WebSocket natif répond à SockJS : SockJS a son propre protocole d'échange."
---

## Définition

**SockJS** est une bibliothèque JavaScript qui imite l'API WebSocket et choisit un transport de repli (streaming HTTP, long-polling) selon ce que le navigateur et le réseau acceptent. Client et serveur doivent parler son protocole.

## Analogie

Un taxi qui prend la route principale ou un chemin de terre, selon l'état de la voie.

## En pratique

```javascript
const sock = new SockJS('https://exemple.fr/chat');
sock.onmessage = (e) => console.log(e.data);
```

## Pièges courants

- Croire qu'un serveur WebSocket natif répond à SockJS : SockJS a son propre protocole d'échange.
- Oublier le point `/info` : SockJS l'interroge d'abord pour choisir le transport.

## À retenir

- SockJS imite l'API WebSocket avec des transports de repli.
- Client et serveur doivent parler le protocole SockJS.
