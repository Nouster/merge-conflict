---
mot: CONFIG
titre: Configuration des tests
niveau: 2
voir_aussi: [RUNNER, PROJECT, TIMEOUT]
docs:
  - titre: Playwright – Test configuration
    url: https://playwright.dev/docs/test-configuration
defis:
  - affirmation: "Une suite peut avoir des réglages différents en local et en CI."
    reponse: vrai
    explication: "La configuration peut lire des variables d'environnement."
    phrase: "Une même suite peut se régler différemment en local et en CI."
  - affirmation: "Les reprises corrigent un test instable."
    reponse: faux
    explication: "Elles masquent l'instabilité sans en traiter la cause."
    phrase: "Croire que les reprises corrigent un test instable : elles ne font que le masquer."
---

## Définition

La **configuration** rassemble les **réglages du lanceur, séparés des tests** : dossiers, délais, reprises, rapports. On change ainsi le comportement d'une suite sans toucher au code des cas de test.

## Analogie

Le tableau de réglage d'un four : la recette reste la même, on change la température et la durée.

## En pratique

```javascript
// playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  retries: process.env.CI ? 2 : 0, // plus de reprises en CI
  timeout: 30000,
  use: { baseURL: 'http://localhost:3000' },
});
```

## Pièges courants

- Recopier la même URL dans chaque test au lieu de la régler une seule fois.
- Croire que les reprises corrigent un test instable : elles ne font que le masquer.

## À retenir

- Les réglages vivent hors du code des tests.
- Une même suite peut se régler différemment en local et en CI.
