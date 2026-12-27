---
mot: FORM
titre: "Form (formulaire)"
niveau: 1
voir_aussi: [INPUT, SUBMIT, BUTTON]
docs:
  - titre: "Playwright – Actions"
    url: https://playwright.dev/docs/input
defis:
  - affirmation: "Un formulaire se teste aussi avec des saisies incorrectes."
    reponse: vrai
    explication: "Les erreurs font partie du comportement."
    phrase: "Tester les saisies valides et invalides."
  - affirmation: "La validation du navigateur suffit à protéger le serveur."
    reponse: faux
    explication: "On peut envoyer une requête sans le navigateur."
    phrase: "Croire que la validation du navigateur protège le serveur."
---

## Définition

Un `form` est la balise HTML qui **regroupe des champs à envoyer ensemble**. Un test d'interface le remplit comme un utilisateur, puis vérifie le résultat.

## Analogie

Un bulletin d'inscription papier : on remplit les cases, puis on le remet.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('inscription', async ({ page }) => {
  await page.setContent('<form><label>Nom <input></label></form>');
  await page.getByLabel('Nom').fill('Ada'); // remplir un champ
  await expect(page.getByLabel('Nom')).toHaveValue('Ada');
});
```

## Pièges courants

- Ne tester que la saisie valide, jamais le champ vide ou incorrect.
- Croire que la validation du navigateur protège le serveur.

## À retenir

- `form` regroupe les champs envoyés ensemble.
- Tester les saisies valides et invalides.
