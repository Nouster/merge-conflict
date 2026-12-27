---
mot: ABORT
titre: "route.abort()"
niveau: 2
voir_aussi: [BROWSER, REQUEST, ASSUME]
docs:
  - titre: "Playwright – Network"
    url: https://playwright.dev/docs/network
defis:
  - affirmation: "La méthode `route.abort()` sert à tester la réaction à une panne réseau."
    reponse: vrai
    explication: "La requête échoue côté page."
    phrase: "`abort` : la requête échoue."
  - affirmation: "`route.abort()` renvoie une réponse simulée au navigateur."
    reponse: faux
    explication: "C'est le rôle de `route.fulfill()`."
    phrase: "Confondre avec `route.fulfill()`, qui répond à la place du serveur."
---

## Définition

**Abort** signifie **interrompre sans aller au bout**. Dans Playwright, `route.abort()` fait échouer une requête interceptée, pour simuler une panne réseau ou bloquer une ressource.

## Analogie

Raccrocher avant que l'autre décroche : l'appel n'aboutit pas, et il faut voir comment on réagit.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('affiche une erreur réseau', async ({ page }) => {
  await page.route('**/api/panier', (route) => route.abort()); // coupe l'appel
  await page.goto('http://localhost:3000');
  await expect(page.getByRole('alert')).toBeVisible();
});
```

## Pièges courants

- Poser la route après la navigation : la requête est déjà partie.
- Confondre avec `route.fulfill()`, qui répond à la place du serveur.

## À retenir

- `abort` : la requête échoue.
- `fulfill` : la requête reçoit une réponse simulée.
