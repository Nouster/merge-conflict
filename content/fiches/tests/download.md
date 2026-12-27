---
mot: DOWNLOAD
titre: Tester un téléchargement
niveau: 3
voir_aussi: [FILE, EVENT, BROWSER, PAGE]
docs:
  - titre: Playwright – Downloads
    url: https://playwright.dev/docs/downloads
defis:
  - affirmation: "Il faut préparer l'attente de l'évènement avant de cliquer."
    reponse: vrai
    explication: "Sinon on peut le manquer."
    phrase: "Préparer l'attente avant l'action."
  - affirmation: "Le fichier temporaire reste disponible après la fermeture du contexte."
    reponse: faux
    explication: "Playwright le supprime."
    phrase: "Compter sur le fichier temporaire après la fermeture du contexte."
---

## Définition

Playwright signale chaque fichier reçu par **l'évènement `download` de la page**. On l'attend avant de cliquer, puis on enregistre le fichier pour le vérifier.

## Analogie

Guetter le facteur avant de commander, pour ne pas rater le colis.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('exporte un CSV', async ({ page }) => {
  await page.goto('/rapports');
  const attente = page.waitForEvent('download'); // avant le clic
  await page.getByRole('button', { name: 'Exporter' }).click();
  const fichier = await attente;
  expect(fichier.suggestedFilename()).toBe('rapport.csv');
  await fichier.saveAs('test-results/rapport.csv');
});
```

## Pièges courants

- Appeler `waitForEvent` après le clic : l'évènement peut déjà être passé.
- Compter sur le fichier temporaire après la fermeture du contexte.

## À retenir

- Préparer l'attente avant l'action.
- `saveAs` conserve le fichier.
