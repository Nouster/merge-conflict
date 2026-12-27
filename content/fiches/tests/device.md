---
mot: DEVICE
titre: "Appareil émulé (device)"
niveau: 3
voir_aussi: [VIEWPORT, BROWSER, SCREENSHOT]
docs:
  - titre: "Playwright – Emulation"
    url: https://playwright.dev/docs/emulation
defis:
  - affirmation: "Un profil de device change aussi le user agent."
    reponse: vrai
    explication: "Pas seulement la taille."
    phrase: "`devices['…']` regroupe des réglages prêts."
  - affirmation: "L'émulation reproduit les performances réelles du téléphone."
    reponse: faux
    explication: "Seul un vrai appareil les montre."
    phrase: "Croire que l'émulation remplace un essai sur un vrai appareil."
---

## Définition

Dans Playwright, un profil de **device** règle d'un coup **taille d'écran, tactile et user agent**. On teste ainsi l'affichage mobile sans téléphone.

## Analogie

Un mannequin d'essayage : il a les mensurations, pas la personne.

## En pratique

```javascript
import { test, expect, devices } from '@playwright/test';

test.use({ ...devices['Pixel 5'] }); // écran, tactile, user agent

test('menu mobile', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page.locator('body')).toBeVisible();
});
```

## Pièges courants

- Croire que l'émulation remplace un essai sur un vrai appareil.
- Changer seulement la largeur et oublier le tactile.

## À retenir

- `devices['…']` regroupe des réglages prêts.
- Émuler n'est pas posséder l'appareil.
