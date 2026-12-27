---
mot: UNCHECK
titre: "Uncheck"
niveau: 1
voir_aussi: [CHECKED, CHECK, INPUT]
docs:
  - titre: "Documentation Playwright"
    url: https://playwright.dev/docs/input
defis:
  - affirmation: "`uncheck()` laisse toujours la case décochée."
    reponse: vrai
    explication: "L'action vise un état final."
    phrase: "`uncheck()` finit toujours décoché."
  - affirmation: "Un `click()` garantit que la case finit décochée."
    reponse: faux
    explication: "Il inverse seulement l'état."
    phrase: "Utiliser `click()` et supposer que la case sera décochée."
---

## Définition

`uncheck()` est l'action Playwright qui **décoche une case**. Elle garantit l'état final, alors qu'un simple clic se contente de l'inverser.

## Analogie

Un interrupteur qu'on met sur « éteint », quel que soit son état de départ.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('refuse la newsletter', async ({ page }) => {
  await page.setContent('<label><input type="checkbox" checked> News</label>');
  await page.getByLabel('News').uncheck(); // décoche
  await expect(page.getByLabel('News')).not.toBeChecked();
});
```

## Pièges courants

- Utiliser `click()` et supposer que la case sera décochée.
- Essayer de décocher un bouton radio : on en choisit un autre à la place.

## À retenir

- `uncheck()` finit toujours décoché.
- On le vérifie avec `not.toBeChecked()`.
