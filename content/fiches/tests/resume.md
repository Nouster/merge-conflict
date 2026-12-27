---
mot: RESUME
titre: "Resume (reprendre)"
niveau: 1
voir_aussi: [BREAKPOINT, PAUSE, STEP]
docs:
  - titre: "Playwright – Debugging"
    url: https://playwright.dev/docs/debug
defis:
  - affirmation: "Resume continue sans relancer depuis le début."
    reponse: vrai
    explication: "L'état des variables est conservé."
    phrase: "Resume continue sans relancer depuis le début."
  - affirmation: "Resume exécute une seule ligne puis s'arrête."
    reponse: faux
    explication: "C'est le rôle du pas à pas."
    phrase: "Confondre avec l'avance pas à pas, qui ne fait qu'une ligne."
---

## Définition

**Resume** **relance un programme suspendu** jusqu'au prochain point d'arrêt ou jusqu'à la fin. On l'utilise après avoir inspecté les variables pendant la pause.

## Analogie

Le bouton lecture d'un film mis en pause : l'histoire reprend là où elle s'était arrêtée.

## En pratique

```javascript
const { test } = require('@playwright/test');

test('inspecter la page', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await page.pause(); // cliquer sur Resume pour continuer
});
```

## Pièges courants

- Confondre avec l'avance pas à pas, qui ne fait qu'une ligne.
- Laisser `page.pause()` dans le code envoyé à l'équipe.

## À retenir

- Resume continue sans relancer depuis le début.
- La pause suivante arrête de nouveau l'exécution.
