---
mot: TEXT
titre: "Localiser par le texte"
niveau: 3
voir_aussi: [LOCATOR, SELECTOR, ROLE, LABEL]
docs:
  - titre: "Playwright – Locators"
    url: https://playwright.dev/docs/locators
defis:
  - affirmation: "Par défaut, `getByText` accepte une partie du texte."
    reponse: vrai
    explication: "L'option `exact` change cela."
    phrase: "Par défaut, `getByText` accepte une partie du texte."
  - affirmation: "Un texte présent deux fois ne gêne jamais un clic Playwright."
    reponse: faux
    explication: "Le mode strict échoue."
    phrase: "Viser un texte présent à plusieurs endroits et violer le mode strict."
---

## Définition

Chercher par le texte, c'est **viser un élément par ce que l'utilisateur lit**, avec `getByText`. Pour un bouton ou un champ, le rôle ou le libellé est plus précis.

## Analogie

Demander son chemin vers « la porte Sortie » plutôt que « la troisième porte à gauche ».

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('message de bienvenue', async ({ page }) => {
  await page.goto('/');
  // correspondance exacte, sinon une partie du texte suffit
  await expect(page.getByText('Bienvenue', { exact: true })).toBeVisible();
});
```

## Pièges courants

- Viser un texte présent à plusieurs endroits et violer le mode strict.
- Casser les tests à chaque changement de traduction sans l'avoir prévu.

## À retenir

- Par défaut, `getByText` accepte une partie du texte.
- Préférer `getByRole` pour les éléments interactifs.
