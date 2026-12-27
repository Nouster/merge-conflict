---
mot: CLIENT
titre: Client
niveau: 2
voir_aussi: [SERVER, REQUEST, RESPONSE, ENDPOINT]
docs:
  - titre: Playwright – API testing
    url: https://playwright.dev/docs/api-testing
defis:
  - affirmation: "Un même programme peut être client de l'un et serveur d'un autre."
    reponse: vrai
    explication: "Une API appelle souvent d'autres services."
    phrase: "Un même programme peut être client de l'un et serveur d'un autre."
  - affirmation: "Un client est forcément un navigateur."
    reponse: faux
    explication: "Un script ou un service peut l'être aussi."
    phrase: "Croire qu'un client est forcément un navigateur."
---

## Définition

Le **client** est le **programme qui prend l'initiative d'une requête** auprès d'un serveur et en exploite la réponse. Un navigateur en est un, un test d'API aussi.

## Analogie

Au restaurant, le client commande et la cuisine répond : jamais l'inverse.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('lit un produit', async ({ request }) => {
  const reponse = await request.get('/api/produits/1'); // le test est le client
  expect(reponse.status()).toBe(200);
});
```

## Pièges courants

- Croire qu'un client est forcément un navigateur.
- Ne vérifier que le statut et ignorer le corps de la réponse.

## À retenir

- Le client demande, le serveur répond.
- Un même programme peut être client de l'un et serveur d'un autre.
