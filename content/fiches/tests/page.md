---
mot: PAGE
titre: "Page Playwright"
niveau: 1
voir_aussi: [LOCATOR, BUTTON, TITLE, OPEN]
docs:
  - titre: "Playwright – Page"
    url: https://playwright.dev/docs/api/class-page
defis:
  - affirmation: "Par défaut, chaque test Playwright reçoit sa propre page."
    reponse: vrai
    explication: "Les tests restent isolés."
    phrase: "Chaque test reçoit sa propre page."
  - affirmation: "On peut oublier `await` sans conséquence."
    reponse: faux
    explication: "Le test continuerait trop tôt."
    phrase: "Oublier `await` devant une action : le test continue trop tôt."
---

## Définition

Dans Playwright, l'objet **page** représente **un onglet du navigateur**. Par lui, le test ouvre une adresse, clique, remplit des champs et observe ce qui s'affiche.

## Analogie

La télécommande d'un écran : toutes les actions passent par elle.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('ouvre le panier', async ({ page }) => {
  await page.goto('/panier'); // un onglet neuf pour ce test
  await expect(page).toHaveTitle(/Panier/);
});
```

## Pièges courants

- Oublier `await` devant une action : le test continue trop tôt.
- Partager une même page entre des tests indépendants.

## À retenir

- `page` représente un onglet du navigateur.
- Chaque test reçoit sa propre page.
