---
mot: CRASH
titre: "Crash (plantage)"
niveau: 1
voir_aussi: [ERROR, STACKTRACE, LOG]
docs:
  - titre: "Playwright – Événement crash"
    url: https://playwright.dev/docs/api/class-page
defis:
  - affirmation: "Journaux et trace aident à trouver la cause."
    reponse: vrai
    explication: "Ils décrivent ce qui précédait l'arrêt."
    phrase: "Journaux et trace aident à trouver la cause."
  - affirmation: "Une assertion fausse signifie que le programme a planté."
    reponse: faux
    explication: "Le programme fonctionne encore."
    phrase: "Confondre avec une assertion fausse, où le programme fonctionne encore."
---

## Définition

Un **crash** est un **arrêt brutal et non voulu** d'un programme ou d'un onglet. Le test ne peut pas continuer : il faut lire les journaux pour trouver la cause.

## Analogie

Une panne moteur en pleine route : pas un mauvais virage, le véhicule ne roule plus.

## En pratique

```javascript
const { test } = require('@playwright/test');

test('surveiller un plantage', async ({ page }) => {
  page.on('crash', () => console.log('onglet planté')); // signal
  await page.goto('https://playwright.dev');
});
```

## Pièges courants

- Relancer le test sans lire les journaux, et perdre la trace de la cause.
- Confondre avec une assertion fausse, où le programme fonctionne encore.

## À retenir

- Crash = arrêt brutal.
- Journaux et trace aident à trouver la cause.
