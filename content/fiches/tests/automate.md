---
mot: AUTOMATE
titre: "Automatiser"
niveau: 1
voir_aussi: [MANUAL, SCRIPT, RUN, SUITE]
docs:
  - titre: "Playwright – Installation"
    url: https://playwright.dev/docs/intro
defis:
  - affirmation: "Un test automatisé se rejoue de la même façon."
    reponse: vrai
    explication: "C'est son intérêt."
    phrase: "Automatiser rend la vérification répétable."
  - affirmation: "Il faut tout automatiser, même ce qui ne sert qu'une fois."
    reponse: faux
    explication: "Le coût dépasserait le gain."
    phrase: "Vouloir tout automatiser, même ce qui ne sert qu'une fois."
---

## Définition

Automatiser, c'est **confier à un programme** une vérification qu'on ferait à la main. On peut alors la rejouer souvent, vite et toujours de la même façon.

## Analogie

Programmer son arrosage au lieu de sortir l'arrosoir chaque soir.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('le titre est affiché', async ({ page }) => {
  await page.goto('/'); // le script clique et regarde à notre place
  await expect(page.getByRole('heading')).toBeVisible();
});
```

## Pièges courants

- Vouloir tout automatiser, même ce qui ne sert qu'une fois.
- Croire qu'un test automatisé trouve ce qu'il ne vérifie pas.

## À retenir

- Automatiser rend la vérification répétable.
- On commence par les parcours les plus importants.
