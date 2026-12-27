---
mot: SERVER
titre: "Server (serveur)"
niveau: 1
voir_aussi: [REQUEST, RESPONSE, HTTP]
docs:
  - titre: "Playwright – Web server"
    url: https://playwright.dev/docs/test-webserver
defis:
  - affirmation: "`webServer` le démarre avant les tests."
    reponse: vrai
    explication: "Playwright attend que l'adresse réponde."
    phrase: "`webServer` le démarre avant les tests."
  - affirmation: "Un serveur partagé garantit des données stables aux tests."
    reponse: faux
    explication: "Elles peuvent changer sans prévenir."
    phrase: "Dépendre d'un serveur partagé dont les données changent sans prévenir."
---

## Définition

Un **server** est un programme qui **attend des requêtes et renvoie des réponses**. Pour un test de bout en bout, l'application doit tourner avant le premier test.

## Analogie

Un serveur de restaurant : il attend les commandes et apporte les plats.

## En pratique

```javascript
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  webServer: {
    command: 'npm run start', // démarre l'application
    url: 'http://localhost:3000',
  },
});
```

## Pièges courants

- Lancer les tests avant que l'application soit prête à répondre.
- Dépendre d'un serveur partagé dont les données changent sans prévenir.

## À retenir

- Il répond aux requêtes des clients.
- `webServer` le démarre avant les tests.
