---
mot: VISIBLE
titre: "Visible"
niveau: 1
voir_aussi: [LOCATOR, EXPECT, WAIT]
docs:
  - titre: "Documentation Playwright"
    url: https://playwright.dev/docs/test-assertions
defis:
  - affirmation: "`toBeVisible()` réessaie avant d'échouer."
    reponse: vrai
    explication: "C'est une assertion avec attente automatique."
    phrase: "`toBeVisible()` réessaie jusqu'au délai maximal."
  - affirmation: "Tout élément présent dans le DOM est forcément affiché."
    reponse: faux
    explication: "Il peut être masqué par le style."
    phrase: "Croire qu'un élément présent dans le DOM est forcément affiché."
---

## Définition

Un élément est visible quand **il occupe une place à l'écran** et n'est pas masqué par `visibility: hidden`. Playwright le vérifie avec `toBeVisible()`, qui patiente jusqu'à ce que ce soit vrai.

## Analogie

Une affiche derrière un rideau fermé est bien dans la salle, mais le public ne la voit pas.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('affiche la confirmation', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page.getByRole('heading')).toBeVisible(); // attend l'affichage
});
```

## Pièges courants

- Croire qu'un élément présent dans le DOM est forcément affiché.
- Ajouter une attente fixe avant `toBeVisible()`, alors que l'assertion patiente déjà.

## À retenir

- Présent dans le DOM ne veut pas dire affiché.
- `toBeVisible()` réessaie jusqu'au délai maximal.
