---
mot: END
titre: End-to-end
niveau: 2
voir_aussi: [SMOKE, BROWSER, UNIT]
docs:
  - titre: "Playwright – Introduction"
    url: https://playwright.dev/docs/intro
defis:
  - affirmation: "On réserve les tests de bout en bout aux parcours critiques."
    reponse: vrai
    explication: "Ils sont lents et coûteux."
    phrase: "Peu de tests de bout en bout, sur les parcours critiques."
  - affirmation: "Un scénario peut compter sur les données créées par le précédent."
    reponse: faux
    explication: "Il doit préparer les siennes."
    phrase: "Chaque scénario prépare ses propres données."
---

## Définition

Un test **end-to-end** (de bout en bout) parcourt l'application comme un utilisateur : interface, serveur et données réunis. Il vérifie que **l'assemblage fonctionne**, au prix d'une exécution lente.

## Analogie

La répétition générale d'un spectacle : acteurs, lumières et son jouent ensemble.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('un achat complet', async ({ page }) => {
  await page.goto('/boutique'); // on part de l'interface, comme un client
  await page.getByRole('button', { name: 'Ajouter' }).click();
  await page.getByRole('link', { name: 'Payer' }).click();
  await expect(page.getByText('Commande confirmée')).toBeVisible();
});
```

## Pièges courants

- Tout tester de bout en bout : la suite devient lente et instable.
- Faire dépendre un scénario des données laissées par le précédent.

## À retenir

- Peu de tests de bout en bout, sur les parcours critiques.
- Chaque scénario prépare ses propres données.
