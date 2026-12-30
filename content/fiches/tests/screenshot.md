---
mot: SCREENSHOT
titre: "Capture d'écran"
niveau: 2
voir_aussi: [PAGE, EXPECT, VIEWER, HEADLESS]
docs:
  - titre: "Playwright – Visual comparisons"
    url: https://playwright.dev/docs/test-snapshots
defis:
  - affirmation: "Une zone qui change à chaque exécution doit être masquée ou figée."
    reponse: vrai
    explication: "Sinon la comparaison échoue sans raison."
    phrase: "Masquer les zones qui changent à chaque fois."
  - affirmation: "On peut mettre à jour les références sans les regarder."
    reponse: faux
    explication: "On risque de valider un défaut visuel."
    phrase: "Accepter de nouvelles références sans les regarder."
---

## Définition

Un **screenshot** est **une image de la page à un instant donné**. Playwright s'en sert pour diagnostiquer un échec, ou pour le comparer à une image de référence avec `toHaveScreenshot()`.

## Analogie

Le jeu des sept différences entre la photo d'hier et celle d'aujourd'hui.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('accueil inchangé', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await expect(page).toHaveScreenshot(); // compare à la référence
});
```

## Pièges courants

- Accepter de nouvelles références sans les regarder.
- Comparer des images produites sur des systèmes différents.

## À retenir

- La première exécution crée la référence.
- Masquer les zones qui changent à chaque fois.
