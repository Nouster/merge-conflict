---
mot: ONCLOSE
titre: "Gestionnaire de fin de WebSocket"
niveau: 3
voir_aussi: [SIGNALR, BUFFER]
docs:
  - titre: "MDN – Événement close de WebSocket"
    url: https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/close_event
defis:
  - affirmation: "Une coupure réseau déclenche aussi le gestionnaire de fin d'un WebSocket."
    reponse: vrai
    explication: "La fin de connexion est signalée dans tous les cas, normal ou erreur."
    phrase: "Croire que le gestionnaire ne se déclenche que sur une fermeture voulue : une coupure réseau le déclenche aussi."
  - affirmation: "Le code 1000 signale toujours une erreur réseau."
    reponse: faux
    explication: "1000 indique une fermeture normale ; une erreur donne un autre code."
    phrase: "Oublier que event.code vaut 1000 pour une fermeture normale, et une autre valeur en cas d'erreur."
---

## Définition

Le **gestionnaire de fin** d'un WebSocket est appelé à la fermeture de la connexion, qu'elle soit voulue ou causée par une erreur. Il reçoit un événement qui contient un code et une raison.

## Analogie

Le rideau qui tombe à la fin d'une pièce : qu'elle se soit terminée comme prévu ou brusquement, le public sait que le spectacle est fini.

## En pratique

```javascript
const ws = new WebSocket("wss://exemple.fr/chat");
ws.onclose = (event) => {
  console.log("Fermé :", event.code);
};
```

## Pièges courants

- Croire que le gestionnaire ne se déclenche que sur une fermeture voulue : une coupure réseau le déclenche aussi.
- Oublier que event.code vaut 1000 pour une fermeture normale, et une autre valeur en cas d'erreur.

## À retenir

- Le gestionnaire reçoit un CloseEvent avec un code et une raison.
- Il ne remplace pas une logique de reconnexion explicite.
