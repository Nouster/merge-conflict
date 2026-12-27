---
mot: BACK
titre: "Back (retour)"
niveau: 1
voir_aussi: [PAGE, RELOAD]
docs:
  - titre: "Playwright – Page"
    url: https://playwright.dev/docs/api/class-page
defis:
  - affirmation: "Playwright peut simuler le bouton retour du navigateur."
    reponse: vrai
    explication: "Avec `page.goBack()`."
    phrase: "`page.goBack()` simule le bouton retour."
  - affirmation: "Après un retour, la page est toujours dans le même état."
    reponse: faux
    explication: "Des champs ou des données peuvent changer."
    phrase: "Croire que la page revient toujours dans le même état."
---

## Définition

**Back** désigne le **retour à la page précédente** dans l'historique du navigateur. Playwright le simule avec `page.goBack()` pour vérifier que rien ne casse.

## Analogie

Revenir d'une page en arrière dans un livre, avec le doigt resté dessus.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('retour', async ({ page }) => {
  await page.goto('data:text/html,<h1>A</h1>');
  await page.goto('data:text/html,<h1>B</h1>');
  await page.goBack(); // bouton retour
  await expect(page.locator('h1')).toHaveText('A');
});
```

## Pièges courants

- Croire que la page revient toujours dans le même état.
- Ne jamais tester le retour après l'envoi d'un formulaire.

## À retenir

- `page.goBack()` simule le bouton retour.
- L'état de la page peut avoir changé.
