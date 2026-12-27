---
mot: FRAME
titre: "Frame (page embarquée)"
niveau: 3
voir_aussi: [LOCATOR, PAGE, FORM]
docs:
  - titre: "Playwright – Frames"
    url: https://playwright.dev/docs/frames
defis:
  - affirmation: "`frameLocator` sert à viser un élément à l'intérieur d'une iframe."
    reponse: vrai
    explication: "Puis on localise dedans."
    phrase: "`frameLocator` permet d'y entrer."
  - affirmation: "`page.locator` trouve directement les boutons d'une iframe."
    reponse: faux
    explication: "Il faut entrer dans la frame."
    phrase: "Chercher avec `page.locator` un élément situé dans une iframe."
---

## Définition

Une **frame** est **un document affiché à l'intérieur d'une page**, par exemple via `iframe`. Ses éléments ne sont pas trouvés depuis la page : il faut d'abord entrer dans la frame.

## Analogie

Une fenêtre dans un mur : ce qu'on voit derrière appartient à une autre pièce.

## En pratique

```javascript
import { test } from '@playwright/test';

test('payer dans la frame', async ({ page }) => {
  await page.goto('https://example.com/commande');
  const paiement = page.frameLocator('#paiement'); // on entre dans la frame
  await paiement.getByRole('button', { name: 'Payer' }).click();
});
```

## Pièges courants

- Chercher avec `page.locator` un élément situé dans une iframe.
- Confondre avec la frame de pile, le bloc mémoire d'un appel de méthode.

## À retenir

- Une frame a son propre document.
- `frameLocator` permet d'y entrer.
