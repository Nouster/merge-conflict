---
mot: IDLE
titre: "IDLE : connexion au repos"
niveau: 3
voir_aussi: [RECONNECT, REALTIME]
docs:
  - titre: "MDN – WebSocket"
    url: https://developer.mozilla.org/en-US/docs/Web/API/WebSocket
defis:
  - affirmation: "Une connexion idle reste ouverte indéfiniment, sans intervention."
    reponse: faux
    explication: "Les NAT et pare-feux ferment souvent les connexions inactives après un délai."
    phrase: "Croire qu'une connexion idle reste ouverte : NAT et pare-feux la coupent souvent après un délai."
  - affirmation: "Une connexion idle peut être coupée par un intermédiaire réseau sans signal côté application."
    reponse: vrai
    explication: "Les intermédiaires ferment les connexions inactives, sans prévenir le client."
    phrase: "Un message régulier évite la coupure pour inactivité."
---

## Définition

Une connexion **idle** (au repos) ne transmet plus rien, mais reste ouverte : elle attend sans consommer de données. Un intermédiaire réseau peut la couper après un délai d'inactivité.

## Analogie

Une ligne téléphonique ouverte mais silencieuse : personne ne parle, et l'opérateur finit par la couper.

## En pratique

```javascript
setInterval(() => {
  if (socket.readyState === WebSocket.OPEN) socket.send('ping');
}, 25000);
```

## Pièges courants

- Croire qu'une connexion idle reste ouverte : NAT et pare-feux la coupent souvent après un délai.
- Confondre idle et bloqué : un thread idle attend un message, il n'est pas en panne.

## À retenir

- Une connexion idle ne transmet rien, mais reste ouverte jusqu'à ce qu'un intermédiaire la coupe.
- Un message régulier évite la coupure pour inactivité.
