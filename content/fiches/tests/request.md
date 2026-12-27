---
mot: REQUEST
titre: "Request (requête)"
niveau: 1
voir_aussi: [RESPONSE, SERVER, HTTP]
docs:
  - titre: "Playwright – API testing"
    url: https://playwright.dev/docs/api-testing
defis:
  - affirmation: "La fixture `request` évite d'ouvrir une page."
    reponse: vrai
    explication: "Elle envoie les requêtes HTTP directement."
    phrase: "La fixture `request` évite d'ouvrir une page."
  - affirmation: "Envoyer la requête suffit à tester l'API, sans regarder le statut."
    reponse: faux
    explication: "Il faut contrôler le statut de la réponse."
    phrase: "Ne vérifier que l'envoi, sans contrôler le statut de la réponse."
---

## Définition

Une **request** est le **message qu'un client envoie à un serveur** pour demander une action. Elle comporte une méthode, une adresse, des en-têtes et parfois un corps.

## Analogie

Un bon de commande : ce qu'on veut, à qui, avec les détails utiles.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('API en ligne', async ({ request }) => {
  const reponse = await request.get('https://playwright.dev'); // envoi
  expect(reponse.status()).toBe(200);
});
```

## Pièges courants

- Ne vérifier que l'envoi, sans contrôler le statut de la réponse.
- Faire dépendre les tests d'une API externe instable.

## À retenir

- Une requête appelle une réponse.
- La fixture `request` évite d'ouvrir une page.
