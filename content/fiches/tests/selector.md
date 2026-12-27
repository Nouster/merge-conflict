---
mot: SELECTOR
titre: "Sélecteur d'élément"
niveau: 3
voir_aussi: [LOCATOR, ROLE, PAGE, WAIT]
docs:
  - titre: "Playwright – Locators"
    url: https://playwright.dev/docs/locators
defis:
  - affirmation: "Un locator Playwright est résolu de nouveau à chaque action."
    reponse: vrai
    explication: "Il suit donc les changements du DOM."
    phrase: "Un locator Playwright est réévalué à chaque action."
  - affirmation: "Le chemin CSS copié depuis le navigateur est le plus stable."
    reponse: faux
    explication: "Il dépend entièrement de la structure."
    phrase: "Copier le chemin CSS généré par le navigateur : il casse au premier changement de mise en page."
---

## Définition

Un sélecteur est **une expression qui désigne un ou plusieurs éléments de la page**. Plus il dépend de la structure et du style, plus le test casse sans vrai défaut.

## Analogie

Retrouver quelqu'un par son nom plutôt que par « la troisième chaise à gauche ».

## En pratique

```javascript
import { test } from '@playwright/test';

test('valide le formulaire', async ({ page }) => {
  await page.goto('/inscription');
  // fragile : dépend de la mise en page
  // await page.locator('div > div:nth-child(3) button').click();
  // stable : ce que voit l'utilisateur
  await page.getByRole('button', { name: 'Valider' }).click();
});
```

## Pièges courants

- Copier le chemin CSS généré par le navigateur : il casse au premier changement de mise en page.
- Ajouter `.first()` pour faire taire le mode strict sans comprendre les doublons.

## À retenir

- Préférer le rôle, le libellé ou un identifiant de test.
- Un locator Playwright est réévalué à chaque action.
