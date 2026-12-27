---
mot: SIGNAL
titre: Signal
niveau: 2
voir_aussi: [EXIT, DAEMON, TEARDOWN]
docs:
  - titre: Node.js – Process
    url: https://nodejs.org/api/process.html
defis:
  - affirmation: "`SIGTERM` demande l'arrêt alors que `SIGKILL` l'impose."
    reponse: vrai
    explication: "Le premier peut être intercepté."
    phrase: "`SIGTERM` demande l'arrêt alors que `SIGKILL` l'impose."
  - affirmation: "Un programme peut nettoyer après avoir reçu `SIGKILL`."
    reponse: faux
    explication: "Ce signal ne peut pas être intercepté."
    phrase: "Compter sur un nettoyage après `SIGKILL` : il ne peut pas être intercepté."
---

## Définition

Un **signal** est une **notification envoyée à un processus** par le système ou un autre programme. `SIGTERM` demande un arrêt propre et peut être intercepté, pour fermer un serveur de test par exemple.

## Analogie

Une annonce de fermeture dans un magasin : on a le temps de finir et de ranger.

## En pratique

```javascript
const http = require('http');

const serveur = http.createServer((req, res) => res.end('ok'));
serveur.listen(0);

process.on('SIGTERM', () => {
  serveur.close(() => process.exit(0)); // arrêt propre
});
```

## Pièges courants

- Compter sur un nettoyage après `SIGKILL` : il ne peut pas être intercepté.
- Intercepter `SIGTERM` sans jamais terminer le processus.

## À retenir

- `SIGTERM` demande l'arrêt alors que `SIGKILL` l'impose.
- `Ctrl+C` envoie `SIGINT`.
