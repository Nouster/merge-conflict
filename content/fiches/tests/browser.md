---
mot: BROWSER
titre: Browser (navigateur Playwright)
niveau: 2
voir_aussi: [PAGE, HEADLESS, SESSION, SCREENSHOT]
docs:
  - titre: Playwright – Browser
    url: https://playwright.dev/docs/api/class-browser
defis:
  - affirmation: "Deux contextes d'un même navigateur ne partagent pas leurs cookies."
    reponse: vrai
    explication: "Chaque contexte est une session à part."
    phrase: "Deux contextes d'un même navigateur ne partagent pas leurs cookies."
  - affirmation: "Il faut relancer le navigateur pour obtenir une session vierge."
    reponse: faux
    explication: "Un nouveau contexte suffit."
    phrase: "Relancer le navigateur à chaque test alors qu'un contexte suffit."
---

## Définition

L'objet `browser` représente **le navigateur lancé**, qui héberge des contextes isolés. Chaque contexte contient ses pages et ses cookies.

## Analogie

Un immeuble : chaque appartement est un contexte fermé aux voisins.

## En pratique

```javascript
const { test } = require('@playwright/test');

test('deux utilisateurs', async ({ browser }) => {
  const alice = await browser.newContext(); // session séparée
  const bob = await browser.newContext();
  await alice.close();
  await bob.close();
});
```

## Pièges courants

- Relancer le navigateur à chaque test alors qu'un contexte suffit.
- Oublier de fermer les contextes créés à la main.

## À retenir

- Deux contextes d'un même navigateur ne partagent pas leurs cookies.
- Le contexte isole cookies et stockage.
