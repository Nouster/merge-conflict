---
mot: ROUTE
titre: "page.route (Playwright)"
niveau: 3
voir_aussi: [REQUEST, RESPONSE, BROWSER, MOCK]
docs:
  - titre: "Playwright – Network"
    url: https://playwright.dev/docs/network
defis:
  - affirmation: "Il faut déclarer l'interception avant l'action qui appelle."
    reponse: vrai
    explication: "Sinon la requête passe."
    phrase: "Déclarer la route avant l'action qui appelle."
  - affirmation: "Une requête interceptée part seule si on ne fait rien."
    reponse: faux
    explication: "Elle reste en attente."
    phrase: "Oublier `fulfill`, `continue` ou `abort` et laisser la requête en attente."
---

## Définition

`route` **intercepte les requêtes dont l'URL correspond à un motif**. Le test peut alors répondre à la place du serveur, modifier ou bloquer l'appel.

## Analogie

Un standardiste qui filtre les appels : il répond lui-même à certains et transmet les autres.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('liste vide', async ({ page }) => {
  // la réponse est simulée, sans backend
  await page.route('**/api/users', route => route.fulfill({ json: [] }));
  await page.goto('/users');
  await expect(page.getByText('Aucun utilisateur')).toBeVisible();
});
```

## Pièges courants

- Déclarer l'interception après le `goto` et rater la première requête.
- Oublier `fulfill`, `continue` ou `abort` et laisser la requête en attente.

## À retenir

- Déclarer la route avant l'action qui appelle.
- Simuler le réseau rend le test stable.
