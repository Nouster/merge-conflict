---
mot: WAIT
titre: "Wait (attendre)"
niveau: 1
voir_aussi: [SLEEP, TIMEOUT, LOCATOR]
docs:
  - titre: "Playwright – Auto-waiting"
    url: https://playwright.dev/docs/actionability
defis:
  - affirmation: "Attendre une condition, pas une durée."
    reponse: vrai
    explication: "Le test reprend dès que la condition est vraie."
    phrase: "Attendre une condition, pas une durée."
  - affirmation: "Une pause fixe convient aussi bien sur toutes les machines."
    reponse: faux
    explication: "Elle est trop longue ou trop courte selon la machine."
    phrase: "Utiliser une pause fixe, trop longue ou trop courte selon la machine."
---

## Définition

**Wait** signifie **attendre qu'une condition soit remplie** avant de continuer. Une interface met du temps à réagir, et un test trop pressé échoue à tort.

## Analogie

Attendre que le feu passe au vert, plutôt que de compter jusqu'à trente.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('attendre le titre', async ({ page }) => {
  await page.goto('https://playwright.dev');
  const lien = page.getByRole('link', { name: 'Get started' });
  await lien.waitFor(); // attend qu'il soit visible
  await expect(lien).toBeVisible();
});
```

## Pièges courants

- Utiliser une pause fixe, trop longue ou trop courte selon la machine.
- Ajouter des attentes avant un clic alors que Playwright attend déjà.

## À retenir

- Attendre une condition, pas une durée.
- Les actions Playwright attendent d'elles-mêmes.
