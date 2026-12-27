---
mot: CLOSE
titre: "Close (fermer)"
niveau: 1
voir_aussi: [OPEN, TEARDOWN, AFTEREACH]
docs:
  - titre: "Playwright – Browser"
    url: https://playwright.dev/docs/api/class-browser
defis:
  - affirmation: "Ce qu'on ouvre soi-même, on le ferme."
    reponse: vrai
    explication: "Celui qui ouvre la ressource est responsable de la libérer."
    phrase: "Ce qu'on ouvre soi-même, on le ferme."
  - affirmation: "Une fermeture écrite après l'assertion s'exécute même si le test échoue."
    reponse: faux
    explication: "L'échec lève une exception qui saute la suite."
    phrase: "Placer la fermeture après une assertion sans `finally` : elle est sautée si le test échoue."
---

## Définition

**Close** consiste à **libérer une ressource** ouverte : navigateur, fichier, connexion. Sans cela, les tests laissent des processus en vie et se gênent entre eux.

## Analogie

Refermer le robinet après usage : sinon l'eau continue de couler pour le suivant.

## En pratique

```javascript
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://playwright.dev');
  await browser.close(); // libère le navigateur
})();
```

## Pièges courants

- Placer la fermeture après une assertion sans `finally` : elle est sautée si le test échoue.
- Fermer à la main la page fournie par le lanceur Playwright, qui s'en charge déjà.

## À retenir

- Ce qu'on ouvre soi-même, on le ferme.
- Utiliser un nettoyage qui s'exécute même en cas d'échec.
