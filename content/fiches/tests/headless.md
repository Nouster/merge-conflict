---
mot: HEADLESS
titre: Navigateur headless
niveau: 2
voir_aussi: [BROWSER, SCREENSHOT, VIEWPORT]
docs:
  - titre: "Playwright – Debugging"
    url: https://playwright.dev/docs/debug
defis:
  - affirmation: "Avec Playwright, `--headed` affiche le navigateur."
    reponse: vrai
    explication: "Utile pour déboguer."
    phrase: "L'option `--headed` affiche le navigateur."
  - affirmation: "Sans fenêtre, aucune capture d'écran n'est possible."
    reponse: faux
    explication: "La page est bien rendue."
    phrase: "Sans fenêtre, les captures d'écran restent possibles."
---

## Définition

Un navigateur **headless** s'exécute **sans interface graphique** : il charge et exécute les pages sans afficher de fenêtre. C'est le mode habituel des tests en intégration continue.

## Analogie

Un pilote aux instruments : il fait le trajet sans regarder par le pare-brise.

## En pratique

```javascript
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false }); // true par défaut
  const page = await browser.newPage();
  await page.goto('https://playwright.dev');
  await browser.close();
})();
```

## Pièges courants

- Croire qu'on ne peut pas faire de capture d'écran sans fenêtre.
- Comparer des captures prises sur des systèmes différents : le rendu varie.

## À retenir

- Sans fenêtre, les captures d'écran restent possibles.
- L'option `--headed` affiche le navigateur.
