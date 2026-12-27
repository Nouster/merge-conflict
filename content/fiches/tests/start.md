---
mot: START
titre: "Start (démarrer)"
niveau: 1
voir_aussi: [STOP, SERVER, RUN]
docs:
  - titre: "Playwright – Web server"
    url: https://playwright.dev/docs/test-webserver
defis:
  - affirmation: "Avant un test de bout en bout, l'application doit être prête."
    reponse: vrai
    explication: "Sinon les premières requêtes échouent."
    phrase: "Avant un test de bout en bout, l'application doit être démarrée et prête."
  - affirmation: "Un serveur démarré par un test peut rester ouvert sans conséquence."
    reponse: faux
    explication: "Il bloque le port et perturbe la suite."
    phrase: "Démarrer un serveur dans le test sans jamais l'arrêter."
---

## Définition

**Start** veut dire **démarrer** un serveur, un chronomètre ou un traitement. Avant un test de bout en bout, l'application doit être démarrée et prête.

## Analogie

Allumer le four avant d'enfourner, et attendre qu'il soit chaud.

## En pratique

```javascript
// playwright.config.js
module.exports = {
  webServer: {
    command: 'npm start', // démarre l'application
    url: 'http://localhost:3000',
  },
};
```

## Pièges courants

- Lancer les tests avant que le serveur soit prêt.
- Démarrer un serveur dans le test sans jamais l'arrêter.

## À retenir

- Démarrer, attendre que ce soit prêt, puis tester.
- Ce qu'on démarre, on l'arrête.
