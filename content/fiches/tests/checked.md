---
mot: CHECKED
titre: "Checked"
niveau: 1
voir_aussi: [UNCHECK, EXPECT, INPUT]
docs:
  - titre: "Documentation Playwright"
    url: https://playwright.dev/docs/input
defis:
  - affirmation: "`toBeChecked()` vérifie qu'une case est cochée."
    reponse: vrai
    explication: "C'est l'assertion Playwright dédiée."
    phrase: "`check()` coche, `toBeChecked()` vérifie."
  - affirmation: "L'attribut `checked=\"false\"` laisse la case décochée."
    reponse: faux
    explication: "La présence de l'attribut suffit à la cocher."
    phrase: "Écrire `checked=\"false\"` en HTML : la case sera quand même cochée."
---

## Définition

`checked` est l'état d'une case à cocher ou d'un bouton radio **sélectionné**. Un test d'interface le vérifie pour s'assurer que le choix de l'utilisateur est bien pris en compte.

## Analogie

Sur un formulaire papier, c'est la croix posée dans la case.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('accepte les conditions', async ({ page }) => {
  await page.setContent('<label><input type="checkbox"> CGU</label>');
  const box = page.getByLabel('CGU');
  await box.check();
  await expect(box).toBeChecked(); // la case est cochée
});
```

## Pièges courants

- Écrire `checked="false"` en HTML : la case sera quand même cochée.
- Cliquer pour cocher sans connaître l'état : un clic peut aussi décocher.

## À retenir

- `check()` coche, `toBeChecked()` vérifie.
- En HTML, la présence de l'attribut suffit.
