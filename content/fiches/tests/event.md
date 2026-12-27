---
mot: EVENT
titre: Événement
niveau: 2
voir_aussi: [CLICK, WAIT, BROWSER]
docs:
  - titre: Playwright – Events
    url: https://playwright.dev/docs/events
defis:
  - affirmation: "Il faut s'abonner avant d'agir."
    reponse: vrai
    explication: "Sinon le fait peut passer inaperçu."
    phrase: "S'abonner d'abord, agir ensuite."
  - affirmation: "On peut s'abonner après l'action sans rien risquer."
    reponse: faux
    explication: "Le fait peut être déjà passé."
    phrase: "S'abonner après l'action : le fait peut être déjà passé."
---

## Définition

Un **événement** est un **fait signalé par un système**, auquel du code peut réagir : clic, saisie, téléchargement. En test, on **commence à l'attendre avant** l'action qui le déclenche.

## Analogie

Une sonnette : il faut être à portée d'oreille avant que quelqu'un appuie.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('télécharge la facture', async ({ page }) => {
  await page.goto('/factures');
  const attente = page.waitForEvent('download'); // avant le clic
  await page.getByRole('link', { name: 'PDF' }).click();
  const fichier = await attente;
  expect(fichier.suggestedFilename()).toContain('.pdf');
});
```

## Pièges courants

- S'abonner après l'action : le fait peut être déjà passé.
- Mettre un `await` sur l'attente avant de cliquer : le test reste bloqué.

## À retenir

- S'abonner d'abord, agir ensuite.
- Attendre l'événement vaut mieux qu'une pause fixe.
