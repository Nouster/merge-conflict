---
mot: RETRY
titre: Relance automatique
niveau: 3
voir_aussi: [FLAKY, QUARANTAINE, PLAYWRIGHT]
docs:
  - titre: Playwright – Retries
    url: https://playwright.dev/docs/test-retries
defis:
  - affirmation: "Relancer un test qui a échoué corrige son instabilité."
    reponse: faux
    explication: "Ça la cache seulement."
    phrase: "Une relance cache l'instabilité, elle ne la corrige pas."
  - affirmation: "Playwright signale comme « flaky » un test réussi au deuxième essai."
    reponse: vrai
    explication: "L'instabilité reste visible."
    phrase: "Un test réussi seulement après relance est signalé comme instable."
---

## Définition

Une **relance** (*retry*) rejoue automatiquement un test qui a échoué. Elle évite de bloquer la CI pour un échec rare, mais **masque** l'instabilité au lieu de la corriger. Les bons outils **signalent** les tests réussis seulement après relance.

## Analogie

Rappeler quelqu'un quand ça ne répond pas : utile, mais si ça arrive tout le temps, la ligne a un problème.

## En pratique

```javascript
// playwright.config.js : deux relances en CI, aucune en local
const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  retries: process.env.CI ? 2 : 0,
});
```

## Pièges courants

- Activer des relances partout et ne plus regarder les tests « flaky ».
- Relancer en local : on s'habitue à l'instabilité au lieu de la voir.

## À retenir

- Une relance cache l'instabilité, elle ne la corrige pas.
- Un test réussi seulement après relance est signalé comme instable.
