---
mot: CHECK
titre: "Check (cocher)"
niveau: 1
voir_aussi: [UNCHECK, CHECKED, LOCATOR]
docs:
  - titre: "Playwright – Actions"
    url: https://playwright.dev/docs/input
defis:
  - affirmation: "Une case déjà cochée le reste."
    reponse: vrai
    explication: "`check` ne clique pas si la case est déjà cochée."
    phrase: "Une case déjà cochée le reste."
  - affirmation: "Sur une case déjà cochée, `click` la laisse cochée."
    reponse: faux
    explication: "Un clic inverse son état."
    phrase: "Utiliser `click` sur une case déjà cochée : elle se décoche."
---

## Définition

Avec Playwright, **check** **coche une case** ou un bouton radio. L'action s'assure ensuite que l'élément est bien coché.

## Analogie

Cocher « lu et approuvé » sur un formulaire, puis vérifier que la croix est là.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('accepter les conditions', async ({ page }) => {
  await page.setContent('<label><input type="checkbox">CGU</label>');
  await page.getByLabel('CGU').check(); // coche
  await expect(page.getByLabel('CGU')).toBeChecked();
});
```

## Pièges courants

- Utiliser `click` sur une case déjà cochée : elle se décoche.
- Oublier le `await`, et vérifier avant que l'action soit finie.

## À retenir

- `check` coche, `uncheck` décoche.
- Une case déjà cochée le reste.
