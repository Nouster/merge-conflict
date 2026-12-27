---
mot: TITLE
titre: "Title (titre de page)"
niveau: 1
voir_aussi: [PAGE, VIEW, EXPECT]
docs:
  - titre: "MDN – Élément title"
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/title
defis:
  - affirmation: "Le title vit dans le `<head>`."
    reponse: vrai
    explication: "La balise `<title>` se place dans l'en-tête du document."
    phrase: "Le title vit dans le `<head>`."
  - affirmation: "Le title d'une page et son `<h1>` sont le même élément."
    reponse: faux
    explication: "L'un s'affiche sur l'onglet, l'autre dans la page."
    phrase: "Confondre le titre de l'onglet avec le titre `<h1>` visible dans la page."
---

## Définition

Le **title** d'une page est le **texte affiché sur l'onglet** du navigateur. Un test de bout en bout le vérifie pour s'assurer qu'il est arrivé sur la bonne page.

## Analogie

L'étiquette au dos d'un classeur : on sait ce qu'il contient sans l'ouvrir.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('page d’accueil', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await expect(page).toHaveTitle(/Playwright/); // titre de l'onglet
});
```

## Pièges courants

- Confondre le titre de l'onglet avec le titre `<h1>` visible dans la page.
- Exiger le texte exact quand une partie stable suffit.

## À retenir

- Le title vit dans le `<head>`.
- `toHaveTitle` réessaie jusqu'au délai maximal.
