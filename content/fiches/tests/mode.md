---
mot: MODE
titre: Modes d'exécution des tests
niveau: 3
voir_aussi: [CONFIG, SUITE, HEADLESS, WARMUP]
docs:
  - titre: Playwright – Parallelism
    url: https://playwright.dev/docs/test-parallel
defis:
  - affirmation: "En mode série, un échec fait sauter les tests suivants du groupe."
    reponse: vrai
    explication: "Playwright les marque comme ignorés."
    phrase: "En série, un échec fait sauter la suite du groupe."
  - affirmation: "En mode parallèle, les processus partagent leurs variables."
    reponse: faux
    explication: "Chaque processus a sa mémoire."
    phrase: "Croire que le mode parallèle partage les variables entre processus."
---

## Définition

Un mode est **un réglage qui change la façon d'exécuter** sans changer les tests. Playwright distingue par exemple `parallel` et `serial` pour un groupe de tests.

## Analogie

Les programmes d'un lave-linge : même linge, déroulement différent.

## En pratique

```javascript
const { test } = require('@playwright/test');

test.describe.configure({ mode: 'serial' }); // ordre imposé

test('crée le panier', async ({ page }) => {
  await page.goto('/panier');
});

test('valide le panier', async ({ page }) => {
  await page.goto('/panier/valider');
});
```

## Pièges courants

- Passer en `serial` pour cacher des tests qui dépendent les uns des autres.
- Croire que le mode parallèle partage les variables entre processus.

## À retenir

- Le mode règle l'exécution, pas le contenu du test.
- En série, un échec fait sauter la suite du groupe.
