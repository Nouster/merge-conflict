---
mot: PAUSE
titre: "Pause"
niveau: 1
voir_aussi: [DEBUG, BREAKPOINT, RESUME]
docs:
  - titre: "Documentation Playwright"
    url: https://playwright.dev/docs/debug
defis:
  - affirmation: "La pause est un outil de débogage local."
    reponse: vrai
    explication: "Elle n'a pas sa place en CI."
    phrase: "C'est un outil de débogage local."
  - affirmation: "Un `page.pause()` doit rester dans le code commité."
    reponse: faux
    explication: "Il faut le retirer après le débogage."
    phrase: "Laisser un `page.pause()` dans le code commité."
---

## Définition

Une pause **suspend l'exécution pour observer l'état du programme**, puis on reprend. Playwright l'offre avec `page.pause()`, qui ouvre son inspecteur.

## Analogie

Mettre un film en pause pour regarder un détail de l'image.

## En pratique

```javascript
const { test } = require('@playwright/test');

test('inspecter la page', async ({ page }) => {
  await page.goto('https://example.com');
  await page.pause(); // le test s'arrête ici, à lancer avec --headed
});
```

## Pièges courants

- Laisser un `page.pause()` dans le code commité.
- Confondre avec une attente fixe de quelques secondes, qui ne permet pas de piloter la reprise.

## À retenir

- On observe, puis on reprend.
- C'est un outil de débogage local.
