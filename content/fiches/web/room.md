---
mot: ROOM
titre: "ROOM : groupe de sockets"
niveau: 3
voir_aussi: [CHANNEL, EMIT]
docs:
  - titre: "Socket.IO – documentation officielle"
    url: https://socket.io/docs/v4/
defis:
  - affirmation: "Chaque socket Socket.IO appartient par défaut à une room à son propre identifiant."
    reponse: vrai
    explication: "C'est ce qui permet d'écrire à un client précis."
    phrase: "Chaque socket est placé dans une room à son propre identifiant."
  - affirmation: "Une room survit à la fermeture de tous ses sockets."
    reponse: faux
    explication: "La room est vidée quand ses sockets se ferment."
    phrase: "Croire que la room survit à la déconnexion : elle est vidée quand le socket se ferme."
---

## Définition

Une **room** (salle) est un groupe nommé de sockets côté serveur : on y ajoute un client avec `join`, puis on diffuse à tout le groupe d'un coup. C'est un regroupement en mémoire, pas un canal persistant.

## Analogie

Une salle de réunion : on fait entrer des personnes, et une annonce atteint tous ceux de la salle.

## En pratique

```javascript
socket.join('salon-3');
io.to('salon-3').emit('msg', 'bienvenue');
```

## Pièges courants

- Croire que la room survit à la déconnexion : elle est vidée quand le socket se ferme.
- Diffuser avec `socket.emit` au lieu de `io.to(...)` : seul ce socket reçoit le message.

## À retenir

- Une room regroupe des sockets pour une diffusion ciblée.
- Chaque socket est placé dans une room à son propre identifiant.
