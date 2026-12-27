---
mot: BUFFER
titre: "Tampon mémoire"
niveau: 3
voir_aussi: [LAG, SHEDDING]
docs:
  - titre: "MDN – WebSocket.bufferedAmount"
    url: https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/bufferedAmount
defis:
  - affirmation: "La propriété bufferedAmount indique les octets envoyés mais pas encore partis."
    reponse: vrai
    explication: "Elle mesure la file d'envoi, pas les octets reçus."
    phrase: "Croire que bufferedAmount mesure les octets reçus : il indique les octets envoyés mais pas encore partis."
  - affirmation: "Un tampon qui grossit sans limite n'a aucune conséquence."
    reponse: faux
    explication: "Il consomme de la mémoire et peut finir par faire planter le client."
    phrase: "Envoyer sans regarder le tampon : un flux trop rapide le fait grossir sans limite."
---

## Définition

Un **tampon** (buffer) est une zone mémoire intermédiaire qui stocke des données en attente d'être envoyées ou traitées. Il absorbe les écarts de débit entre deux côtés.

## Analogie

Un bac d'attente à la caisse : les clients s'accumulent quand le caissier est plus lent, sans être perdus.

## En pratique

```javascript
const ws = new WebSocket("wss://exemple.fr/chat");
ws.onopen = () => {
  ws.send("bonjour");
  console.log(ws.bufferedAmount);
};
```

## Pièges courants

- Croire que bufferedAmount mesure les octets reçus : il indique les octets envoyés mais pas encore partis.
- Envoyer sans regarder le tampon : un flux trop rapide le fait grossir sans limite.

## À retenir

- bufferedAmount donne le nombre d'octets en attente d'envoi.
- Un tampon plein oblige à ralentir la production, sinon la mémoire grandit sans fin.
