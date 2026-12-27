---
mot: RELOAD
titre: "Reload"
niveau: 1
voir_aussi: [PAGE, OPEN, WAIT]
docs:
  - titre: "Documentation Playwright"
    url: https://playwright.dev/docs/api/class-page
defis:
  - affirmation: "Le `localStorage` est conservé après un rechargement."
    reponse: vrai
    explication: "Il est stocké par le navigateur."
    phrase: "Cookies et `localStorage` restent."
  - affirmation: "Une variable JavaScript de la page survit au rechargement."
    reponse: faux
    explication: "La mémoire repart de zéro."
    phrase: "Attendre qu'une variable JavaScript survive au rechargement."
---

## Définition

`reload()` **recharge la page courante** dans le navigateur. Un test l'utilise pour vérifier qu'une donnée a bien été conservée.

## Analogie

Fermer un tiroir et le rouvrir pour vérifier que l'objet y est toujours.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('garde le contenu', async ({ page }) => {
  await page.goto('https://example.com');
  await page.reload(); // recharge la page
  await expect(page).toHaveTitle(/Example/);
});
```

## Pièges courants

- Attendre qu'une variable JavaScript survive au rechargement.
- Recharger pour masquer un affichage qui ne se met pas à jour tout seul.

## À retenir

- La mémoire de la page repart de zéro.
- Cookies et `localStorage` restent.
