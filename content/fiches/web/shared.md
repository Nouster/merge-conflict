---
mot: SHARED
titre: "SHARED : SharedWorker partagé entre onglets"
niveau: 3
voir_aussi: [CHANNEL, ROOM]
docs:
  - titre: "MDN – SharedWorker"
    url: https://developer.mozilla.org/en-US/docs/Web/API/SharedWorker
defis:
  - affirmation: "Un SharedWorker est unique pour toutes les pages d'une même origine."
    reponse: vrai
    explication: "Plusieurs onglets se connectent au même Worker via son port."
    phrase: "Un SharedWorker est unique pour toutes les pages d'une même origine."
  - affirmation: "Les onglets partagent les variables globales du SharedWorker."
    reponse: faux
    explication: "Chaque onglet n'accède au Worker que par son port."
    phrase: "Croire que les variables globales sont partagées entre onglets : le Worker a sa propre mémoire, les onglets communiquent par `port`."
---

## Définition

Un **SharedWorker** est un Worker unique que plusieurs onglets d'une même origine partagent. Chaque onglet s'y connecte par un port, et le Worker traite les messages une seule fois pour tous.

## Analogie

Une seule imprimante au bureau : chaque poste envoie ses travaux à la même machine.

## En pratique

```javascript
const worker = new SharedWorker('/worker.js');
worker.port.onmessage = (e) => console.log(e.data);
worker.port.postMessage('bonjour');
```

## Pièges courants

- Croire que les variables globales sont partagées entre onglets : le Worker a sa propre mémoire, les onglets communiquent par `port`.
- Oublier `port.start()` avec `addEventListener` : sans lui, les messages ne sont pas livrés.

## À retenir

- Un SharedWorker est unique pour toutes les pages d'une même origine.
- Les échanges passent par `port`, pas par des variables partagées.
