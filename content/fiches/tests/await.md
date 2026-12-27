---
mot: AWAIT
titre: "await"
niveau: 3
voir_aussi: [ASYNC, WAIT, TIMEOUT, SLEEP]
docs:
  - titre: "MDN – await"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await
defis:
  - affirmation: "La règle `no-floating-promises` aide à repérer un `await` oublié."
    reponse: vrai
    explication: "Elle signale les promesses ni attendues ni gérées."
    phrase: "La règle ESLint `no-floating-promises` repère les oublis en TypeScript."
  - affirmation: "`await` attend aussi les promesses lancées sans être renvoyées."
    reponse: faux
    explication: "Seule la promesse attendue suspend la fonction."
    phrase: "Croire que `await` attend les promesses lancées par la fonction appelée sans être renvoyées."
---

## Définition

`await` **suspend la fonction asynchrone jusqu'au résultat d'une promesse**. Sans lui, un test continue et peut se terminer avant que l'assertion ait été évaluée.

## Analogie

Attendre le ticket du pressing avant de partir, au lieu de sortir en espérant que la veste suivra.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('affiche la confirmation', async ({ page }) => {
  await page.goto('/commande');
  await page.getByRole('button', { name: 'Payer' }).click();
  // await : l'assertion réessaie jusqu'au succès ou au délai
  await expect(page.getByRole('status')).toHaveText('Merci');
});
```

## Pièges courants

- Oublier `await` devant une assertion asynchrone : le résultat arrive après la fin du test.
- Croire que `await` attend les promesses lancées par la fonction appelée sans être renvoyées.

## À retenir

- `await` s'utilise dans une fonction `async` ou au niveau d'un module.
- La règle ESLint `no-floating-promises` repère les oublis en TypeScript.
