---
mot: PRESENCE
titre: "PRESENCE : qui est en ligne"
niveau: 3
voir_aussi: [CHANNEL, ROOM]
docs:
  - titre: "MDN – Navigator.onLine"
    url: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine
defis:
  - affirmation: "La présence est tenue par le serveur, pas par le navigateur seul."
    reponse: vrai
    explication: "Seul le serveur voit la liste de tous les clients connectés au canal."
    phrase: "La présence est une liste tenue par le serveur, mise à jour en direct."
  - affirmation: "`navigator.onLine` garantit que le serveur reçoit bien vos messages."
    reponse: faux
    explication: "Il ne reflète que la présence d'un réseau local, pas la joignabilité du serveur."
    phrase: "Se fier à `navigator.onLine` : il dit si la machine a un réseau, pas si le serveur vous voit."
---

## Définition

La **présence** indique qui est connecté à un canal à un instant donné : le serveur tient la liste et prévient les autres quand quelqu'un arrive ou part. Ce n'est pas la connexion réseau d'un client, qu'un navigateur peut croire active alors qu'elle est coupée.

## Analogie

Le tableau lumineux d'une équipe : une pastille verte s'allume quand quelqu'un se connecte, et s'éteint quand il part.

## En pratique

```javascript
socket.on('join', (user) => presents.add(user.id));
socket.on('leave', (user) => presents.delete(user.id));
console.log([...presents]);
```

## Pièges courants

- Se fier à `navigator.onLine` : il dit si la machine a un réseau, pas si le serveur vous voit.
- Oublier le départ brutal : sans heartbeat, un client qui coupe ne déclenche jamais de « leave ».

## À retenir

- La présence est une liste tenue par le serveur, mise à jour en direct.
- Un « join » ou « leave » ne prouve que ce que le serveur voit, pas le réseau du client.
