---
mot: PRESS
titre: "press"
niveau: 1
voir_aussi: [LOCATOR, SUBMIT, INPUT, BUTTON]
docs:
  - titre: "Playwright – Actions"
    url: https://playwright.dev/docs/input
defis:
  - affirmation: "Pour remplir un champ avec un long texte, `fill` convient mieux que `press`."
    reponse: vrai
    explication: "press envoie une touche à la fois."
    phrase: "Utiliser `press` pour saisir un long texte : `fill` est fait pour cela."
  - affirmation: "Playwright comprend le nom de touche `Entree`."
    reponse: faux
    explication: "Le nom attendu est Enter."
    phrase: "Mal écrire le nom d'une touche, comme `Entree` au lieu de `Enter`."
---

## Définition

`press` est l'action de Playwright qui **simule l'appui sur une touche** du clavier. Elle sert à valider avec Entrée ou à tester un raccourci.

## Analogie

Un doigt invisible qui appuie sur une touche à votre place.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('valider avec Entrée', async ({ page }) => {
  await page.setContent('<form onsubmit="document.title=\'ok\';return false"><input></form>');
  await page.locator('input').press('Enter'); // appui sur la touche
  await expect(page).toHaveTitle('ok');
});
```

## Pièges courants

- Utiliser `press` pour saisir un long texte : `fill` est fait pour cela.
- Mal écrire le nom d'une touche, comme `Entree` au lieu de `Enter`.

## À retenir

- `press` : une touche ou une combinaison.
- `fill` : un texte entier.
