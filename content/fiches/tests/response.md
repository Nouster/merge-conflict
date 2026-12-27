---
mot: RESPONSE
titre: "Response (réponse HTTP)"
niveau: 1
voir_aussi: [REQUEST, STATUS, SERVER]
docs:
  - titre: "Playwright – APIResponse"
    url: https://playwright.dev/docs/api/class-apiresponse
defis:
  - affirmation: "Une réponse HTTP contient un statut, des en-têtes et un corps."
    reponse: vrai
    explication: "Le corps peut être vide."
    phrase: "Statut, en-têtes, corps."
  - affirmation: "Avec Playwright, une erreur 500 fait échouer le test toute seule."
    reponse: faux
    explication: "Il faut vérifier le statut soi-même."
    phrase: "Croire qu'une erreur 500 fait échouer le test toute seule."
---

## Définition

Une **response** est ce que **le serveur renvoie après une requête** : un statut, des en-têtes et un corps. Un test d'API vérifie surtout le statut et le corps.

## Analogie

Le colis reçu après une commande : on lit l'étiquette, puis on ouvre la boîte.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('liste des utilisateurs', async ({ request }) => {
  const response = await request.get('https://example.com/');
  expect(response.status()).toBe(200); // vérifier le statut
});
```

## Pièges courants

- Lire le corps sans avoir vérifié le statut.
- Croire qu'une erreur 500 fait échouer le test toute seule.

## À retenir

- Statut, en-têtes, corps.
- Toujours vérifier le statut.
