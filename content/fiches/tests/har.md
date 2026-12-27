---
mot: HAR
titre: Archive HTTP (HAR)
niveau: 3
voir_aussi: [RECORD, ROUTE, MOCK, REQUEST]
docs:
  - titre: Playwright – Mock APIs
    url: https://playwright.dev/docs/mock#mocking-with-har-files
defis:
  - affirmation: "Un fichier HAR garde les requêtes et les réponses."
    reponse: vrai
    explication: "C'est ce qui permet de les rejouer."
    phrase: "Un HAR contient requêtes et réponses."
  - affirmation: "Un HAR se met à jour tout seul quand l'API change."
    reponse: faux
    explication: "Il faut le réenregistrer."
    phrase: "Garder un vieil enregistrement alors que l'API a changé."
---

## Définition

Un HAR est **un fichier JSON qui enregistre les requêtes et réponses d'un navigateur**. Playwright peut le rejouer pour tester sans le vrai serveur.

## Analogie

L'enregistrement d'une conversation, repassé quand l'interlocuteur est absent.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('liste les produits', async ({ page }) => {
  await page.routeFromHAR('tests/api.har', {
    url: '**/api/**',
    update: false, // true pour réenregistrer
  });
  await page.goto('/produits');
  await expect(page.getByRole('listitem')).not.toHaveCount(0);
});
```

## Pièges courants

- Committer un HAR sans le relire : un fichier HAR peut contenir des cookies ou des jetons.
- Garder un vieil enregistrement alors que l'API a changé.

## À retenir

- Un HAR contient requêtes et réponses.
- `routeFromHAR` les rejoue.
