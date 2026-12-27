---
mot: ASYNC
titre: "async"
niveau: 2
voir_aussi: [WAIT, SYNC, TIMEOUT]
docs:
  - titre: "MDN – async function"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function
defis:
  - affirmation: "Une fonction déclarée `async` renvoie toujours une promesse."
    reponse: vrai
    explication: "Même une valeur simple est enveloppée."
    phrase: "Une fonction `async` renvoie une promesse."
  - affirmation: "Le mot-clé `async` fait tourner la fonction dans un autre thread."
    reponse: faux
    explication: "Il ne crée pas de thread : il permet seulement d'attendre des promesses."
    phrase: "Penser que `async` exécute la fonction dans un autre thread."
---

## Définition

Le mot-clé **async** déclare une fonction qui **renvoie toujours une promesse** et autorise `await` dans son corps. Un test asynchrone n'est fiable que si le lanceur attend cette promesse.

## Analogie

Commander au comptoir : on reçoit un ticket tout de suite, le plat plus tard. Il faut attendre son numéro avant de goûter.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('affiche le titre', async ({ page }) => {
  await page.goto('http://localhost:3000'); // attendre la navigation
  await expect(page).toHaveTitle('Accueil'); // attendre l'assertion
});
```

## Pièges courants

- Oublier `await` devant une assertion : le test peut finir avant la vérification.
- Penser que `async` exécute la fonction dans un autre thread.

## À retenir

- Une fonction `async` renvoie une promesse.
- Chaque opération asynchrone d'un test s'attend avec `await`.
