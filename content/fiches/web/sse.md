---
mot: SSE
titre: Server-Sent Events
niveau: 3
voir_aussi: [STREAMING, WEBSOCKET, DATA]
docs:
  - titre: MDN – Utiliser les évènements envoyés par le serveur
    url: https://developer.mozilla.org/fr/docs/Web/API/Server-sent_events/Using_server-sent_events
defis:
  - affirmation: "Avec SSE, le client peut envoyer des messages sur le même flux."
    reponse: faux
    explication: "Le flux va du serveur vers le client seulement."
    phrase: "Le flux SSE va du serveur vers le client seulement."
  - affirmation: "`EventSource` se reconnecte tout seul après une coupure."
    reponse: vrai
    explication: "Sans code en plus."
    phrase: "`EventSource` se reconnecte tout seul après une coupure."
---

## Définition

Les **Server-Sent Events** sont un flux **texte** du **serveur vers le navigateur**, sur une simple réponse HTTP (`text/event-stream`). Côté navigateur, `EventSource` lit les messages et se **reconnecte seul** en cas de coupure. Pour parler dans les deux sens, on prend plutôt une WebSocket.

## Analogie

Une radio : on écoute, on ne parle pas dans le poste.

## En pratique

```javascript
const flux = new EventSource("/scores");
flux.onmessage = (e) => console.log("score :", e.data);
```

## Pièges courants

- Choisir SSE pour un chat où le client doit aussi envoyer en continu.
- Mettre derrière un proxy qui garde la réponse en mémoire au lieu de la transmettre.

## À retenir

- Le flux SSE va du serveur vers le client seulement.
- `EventSource` se reconnecte tout seul après une coupure.
