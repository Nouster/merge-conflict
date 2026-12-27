---
mot: EMIT
titre: "EMIT : envoyer un événement nommé"
niveau: 3
voir_aussi: [SOCKETIO, ROOM]
docs:
  - titre: "Socket.IO – documentation officielle"
    url: https://socket.io/docs/v4/
defis:
  - affirmation: "Dans Socket.IO, un callback passé à emit reçoit un accusé de réception."
    reponse: vrai
    explication: "Le dernier argument de emit peut être une fonction appelée à la réponse."
    phrase: "Un callback en dernier argument reçoit un accusé de réception."
  - affirmation: "Un emit sans `on` correspondant est reçu et traité par le serveur automatiquement."
    reponse: faux
    explication: "Sans écouteur de même nom, l'événement n'est traité par aucun code."
    phrase: "Oublier que `emit` ne reçoit rien : il faut un `on` de même nom de l'autre côté."
---

## Définition

**Émettre** (emit) un événement, c'est l'envoyer sous un nom précis que l'autre bout écoute avec `on`. Dans Socket.IO, `socket.emit('msg', data)` envoie l'événement `msg` avec ses données.

## Analogie

Sonner une cloche précise : seuls ceux qui attendent ce son réagissent.

## En pratique

```javascript
socket.emit('msg', { texte: 'bonjour' });
socket.on('msg', (data) => console.log(data));
```

## Pièges courants

- Oublier que `emit` ne reçoit rien : il faut un `on` de même nom de l'autre côté.
- Croire que `emit` attend une réponse : sans callback, il ne renvoie aucun accusé.

## À retenir

- Un événement est un nom suivi de ses données.
- Un callback en dernier argument reçoit un accusé de réception.
