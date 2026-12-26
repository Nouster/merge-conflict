---
mot: LOCATOR
titre: "Locator"
niveau: 1
voir_aussi: [BUTTON, PAGE, LABEL, PRESS]
docs:
  - titre: "Playwright – Locators"
    url: https://playwright.dev/docs/locators
defis:
  - affirmation: "Un clic échoue si le locator désigne plusieurs éléments."
    reponse: vrai
    explication: "Playwright exige un seul élément pour agir."
    phrase: "Viser plusieurs éléments à la fois : une action comme le clic échoue alors."
  - affirmation: "Le plus sûr est un long chemin CSS qui décrit toute la structure de la page."
    reponse: faux
    explication: "Il casse au moindre changement de structure."
    phrase: "Préférer un chemin CSS long et fragile au rôle ou au texte visible."
---

## Définition

Un locator est **la description d'un élément de la page** dans Playwright. Il n'attrape rien tout de suite : l'élément est cherché au moment de chaque action.

## Analogie

Une adresse sur une enveloppe : le facteur la suit à chaque passage, même si la façade a été repeinte.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('menu', async ({ page }) => {
  await page.setContent('<nav id="menu">Accueil</nav>');
  const menu = page.locator('#menu'); // description, pas encore de recherche
  await expect(menu).toHaveText('Accueil');
});
```

## Pièges courants

- Préférer un chemin CSS long et fragile au rôle ou au texte visible.
- Viser plusieurs éléments à la fois : une action comme le clic échoue alors.

## À retenir

- L'élément est cherché à chaque action.
- Préférer `getByRole` ou `getByLabel`.
