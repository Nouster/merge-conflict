---
mot: TOHAVETEXT
titre: "toHaveText (Playwright)"
niveau: 3
voir_aussi: [EXPECT, LOCATOR, TOCONTAIN, AWAIT]
docs:
  - titre: "Playwright – Assertions"
    url: https://playwright.dev/docs/test-assertions
defis:
  - affirmation: "Pour vérifier un morceau de texte, `toContainText` convient."
    reponse: vrai
    explication: "C'est l'assertion partielle."
    phrase: "Pour un morceau de texte, utiliser `toContainText`."
  - affirmation: "Avec une chaîne, `toHaveText` accepte n'importe quel morceau du texte."
    reponse: faux
    explication: "La chaîne doit couvrir tout le texte."
    phrase: "Croire qu'une chaîne passée à `toHaveText` accepte un simple morceau du texte."
---

## Définition

`toHaveText` est une assertion Playwright qui **attend qu'un élément affiche le texte voulu**. Elle réessaie jusqu'au succès ou au timeout.

## Analogie

Guetter un panneau de gare jusqu'à ce que la bonne destination s'affiche, sans partir au premier coup d'œil.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('confirme le paiement', async ({ page }) => {
  await page.goto('/panier');
  await page.getByRole('button', { name: 'Payer' }).click();
  // réessaie tant que le texte n'est pas le bon
  await expect(page.getByRole('status')).toHaveText('Paiement accepté');
});
```

## Pièges courants

- Oublier `await` devant `expect` : le test n'attend pas l'assertion.
- Croire qu'une chaîne passée à `toHaveText` accepte un simple morceau du texte.

## À retenir

- Elle réessaie automatiquement.
- Pour un morceau de texte, utiliser `toContainText`.
