---
mot: LAUNCH
titre: Lancer un navigateur ou un débogueur
niveau: 3
voir_aussi: [BROWSER, HEADLESS, DEBUG, START]
docs:
  - titre: Playwright – BrowserType
    url: https://playwright.dev/docs/api/class-browsertype#browser-type-launch
defis:
  - affirmation: "`connect` rejoint un navigateur déjà lancé, au contraire de `launch`."
    reponse: vrai
    explication: "`launch` en démarre un nouveau."
    phrase: "`launch` démarre le navigateur, `connect` en rejoint un."
  - affirmation: "Chaque test a toujours besoin d'un nouveau navigateur."
    reponse: faux
    explication: "Un nouveau contexte suffit."
    phrase: "Relancer un navigateur pour chaque test alors qu'un contexte suffit."
---

## Définition

`launch` **démarre un nouveau processus de navigateur** piloté par Playwright. Le même mot désigne dans VS Code la configuration qui lance un débogage.

## Analogie

Tourner la clé : le moteur démarre avant qu'on puisse rouler.

## En pratique

```javascript
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false }); // nouveau navigateur
  const page = await browser.newPage();
  await page.goto('https://example.com');
  await browser.close();
})();
```

## Pièges courants

- Oublier `browser.close()` dans un script et laisser le processus ouvert.
- Relancer un navigateur pour chaque test alors qu'un contexte suffit.

## À retenir

- `launch` démarre le navigateur, `connect` en rejoint un.
- Toujours fermer ce qu'on a lancé.
