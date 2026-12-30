---
mot: STEP
titre: "Pas à pas"
niveau: 1
voir_aussi: [BREAKPOINT, DEBUG, PAUSE, RESUME]
docs:
  - titre: "Playwright – test.step"
    url: https://playwright.dev/docs/api/class-test#test-step
defis:
  - affirmation: "`test.step` rend le rapport Playwright plus lisible."
    reponse: vrai
    explication: "Chaque étape y porte un nom."
    phrase: "`test.step` rend le rapport Playwright plus lisible."
  - affirmation: "« Step over » et « step into » font la même chose."
    reponse: faux
    explication: "L'un passe l'appel, l'autre y entre."
    phrase: "Confondre « step over » (passer l'appel) et « step into » (entrer dedans)."
---

## Définition

Un **pas** (step) du débogueur exécute **une instruction à la fois**, pour observer le programme de près. Dans Playwright, `test.step` nomme aussi une étape d'un scénario.

## Analogie

Regarder un film image par image pour voir le moment précis de la chute.

## En pratique

```javascript
import { test } from '@playwright/test';

test('paiement', async ({ page }) => {
  await test.step('ouvrir le panier', async () => {
    await page.goto('/panier');
  });
});
```

## Pièges courants

- Avancer pas à pas depuis le début au lieu de poser un point d'arrêt.
- Confondre « step over » (passer l'appel) et « step into » (entrer dedans).

## À retenir

- Un pas exécute une instruction à la fois.
- `test.step` rend le rapport Playwright plus lisible.
