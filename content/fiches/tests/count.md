---
mot: COUNT
titre: "Count (compter)"
niveau: 1
voir_aussi: [SIZE, LENGTH, ITEM]
docs:
  - titre: "Playwright – Locator"
    url: https://playwright.dev/docs/api/class-locator
defis:
  - affirmation: "`toHaveCount()` attend que le nombre soit le bon."
    reponse: vrai
    explication: "Il réessaie jusqu'au délai maximal."
    phrase: "`toHaveCount()` attend le bon nombre."
  - affirmation: "`count()` attend que la liste ait fini de se charger."
    reponse: faux
    explication: "Il lit l'état du moment."
    phrase: "`count()` lit tout de suite."
---

## Définition

**Count** veut dire **compter des éléments**. Dans Playwright, `locator.count()` donne le nombre d'éléments trouvés à cet instant.

## Analogie

Compter les élèves dans le bus avant de repartir.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('trois articles', async ({ page }) => {
  await page.setContent('<ul><li>a</li><li>b</li><li>c</li></ul>');
  await expect(page.locator('li')).toHaveCount(3); // attend le bon nombre
  expect(await page.locator('li').count()).toBe(3);
});
```

## Pièges courants

- Utiliser `count()` sur une liste qui se charge encore.
- Vérifier seulement le nombre, jamais le contenu.

## À retenir

- `count()` lit tout de suite.
- `toHaveCount()` attend le bon nombre.
