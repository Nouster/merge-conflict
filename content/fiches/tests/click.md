---
mot: CLICK
titre: Clic
niveau: 2
voir_aussi: [PRESS, FILL, LOCATOR, BUTTON]
docs:
  - titre: Playwright – Actions
    url: https://playwright.dev/docs/input
defis:
  - affirmation: "Playwright attend que l'élément soit actionnable avant de cliquer."
    reponse: vrai
    explication: "Une pause manuelle est inutile."
    phrase: "Playwright attend que l'élément soit actionnable avant de cliquer."
  - affirmation: "L'option `force: true` est sans risque pour la fiabilité du test."
    reponse: faux
    explication: "Elle saute des vérifications et peut cacher un défaut."
    phrase: "Forcer avec `force: true` : on peut masquer un vrai défaut d'interface."
---

## Définition

`click` **simule un clic de souris sur un élément**. Playwright **attend d'abord qu'il soit actionnable** : visible, stable, activé et non recouvert.

## Analogie

Appuyer sur le bouton d'un ascenseur : on attend qu'il soit accessible et allumable.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('ajoute au panier', async ({ page }) => {
  await page.goto('/produit/1');
  await page.getByRole('button', { name: 'Ajouter' }).click(); // attente automatique
  await expect(page.getByText('1 article')).toBeVisible();
});
```

## Pièges courants

- Ajouter une pause avant chaque clic : l'attente est déjà automatique.
- Forcer avec `force: true` : on peut masquer un vrai défaut d'interface.

## À retenir

- Playwright attend que l'élément soit actionnable avant de cliquer.
- Cibler par rôle et nom accessible.
