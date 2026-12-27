---
mot: STOP
titre: "Stop (arrêter)"
niveau: 1
voir_aussi: [PAUSE, RESUME, START]
docs:
  - titre: "Playwright – Tracing"
    url: https://playwright.dev/docs/api/class-tracing
defis:
  - affirmation: "Arrêter la trace avec un chemin l'enregistre."
    reponse: vrai
    explication: "L'option `path` écrit le fichier."
    phrase: "Arrêter la trace avec un chemin l'enregistre."
  - affirmation: "Après un arrêt, on reprend à la ligne où l'on était."
    reponse: faux
    explication: "Seule une pause le permet."
    phrase: "Contrairement à une pause, on ne reprend pas là où l'on s'était arrêté."
---

## Définition

**Stop** **met fin à une exécution ou à un enregistrement** en cours. Contrairement à une pause, on ne reprend pas là où l'on s'était arrêté.

## Analogie

Éteindre le dictaphone : la bande est enregistrée, la séance est finie.

## En pratique

```javascript
const { test } = require('@playwright/test');

test('avec trace', async ({ context, page }) => {
  await context.tracing.start({ screenshots: true, snapshots: true });
  await page.goto('https://playwright.dev');
  await context.tracing.stop({ path: 'trace.zip' }); // fin et sauvegarde
});
```

## Pièges courants

- Confondre arrêt et pause pendant une session dans l'IDE.
- Oublier d'arrêter un enregistrement : aucun fichier n'est produit.

## À retenir

- Stop termine, pause suspend.
- Arrêter la trace avec un chemin l'enregistre.
