---
mot: STREAMING
titre: Streaming
niveau: 3
voir_aussi: [SSE, WEBSOCKET, CHUNK]
docs:
  - titre: MDN – Streams API
    url: https://developer.mozilla.org/fr/docs/Web/API/Streams_API
defis:
  - affirmation: "Le streaming oblige à tout préparer avant d'envoyer."
    reponse: faux
    explication: "On envoie au fil de l'eau."
    phrase: "Le streaming envoie au fil de l'eau, sans tout préparer d'abord."
  - affirmation: "Le client peut afficher les premiers résultats avant la fin."
    reponse: vrai
    explication: "Sans attendre le reste."
    phrase: "Le client affiche les premiers résultats avant la fin."
---

## Définition

Le **streaming** envoie les données **au fil de l'eau**, morceau par morceau, au lieu d'attendre d'avoir tout préparé. Le client affiche les premiers résultats tout de suite. Sur le Web, on le fait avec des réponses par morceaux, SSE ou WebSocket.

## Analogie

Regarder un film en ligne pendant qu'il se télécharge, au lieu d'attendre la fin.

## En pratique

```javascript
const rep = await fetch("/export");
const lecteur = rep.body.getReader();
for (;;) {
  const { done, value } = await lecteur.read();
  if (done) break;
  console.log("reçu", value.length, "octets");
}
```

## Pièges courants

- Charger un gros export entier en mémoire avant de l'envoyer.
- Oublier qu'un proxy peut retenir les morceaux et casser le streaming.

## À retenir

- Le streaming envoie au fil de l'eau, sans tout préparer d'abord.
- Le client affiche les premiers résultats avant la fin.
