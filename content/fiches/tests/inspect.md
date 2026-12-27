---
mot: INSPECT
titre: "Inspecter"
niveau: 1
voir_aussi: [DEBUG, BREAKPOINT, PAUSE, PAGE]
docs:
  - titre: "Playwright – Déboguer"
    url: https://playwright.dev/docs/debug
defis:
  - affirmation: "Un `page.pause()` oublié dans un test est un problème."
    reponse: vrai
    explication: "La pause est faite pour le débogage, pas pour le dépôt."
    phrase: "Oublier `page.pause()` dans un test envoyé sur le dépôt."
  - affirmation: "Pour comprendre une page, mieux vaut deviner sa structure."
    reponse: faux
    explication: "Les outils d'inspection la montrent telle qu'elle est."
    phrase: "Deviner la structure d'une page au lieu de la regarder."
---

## Définition

Inspecter, c'est **examiner de près un élément ou une variable** pour comprendre un comportement. Les outils du navigateur et le débogueur le permettent sans modifier le code.

## Analogie

Le mécanicien qui soulève le capot pour regarder, avant de toucher à quoi que ce soit.

## En pratique

```javascript
const { test } = require('@playwright/test');

test('regarder la page', async ({ page }) => {
  await page.setContent('<button>Envoyer</button>');
  await page.pause(); // ouvre l'Inspector : on examine la page
});
```

## Pièges courants

- Deviner la structure d'une page au lieu de la regarder.
- Oublier `page.pause()` dans un test envoyé sur le dépôt.

## À retenir

- Regarder avant de corriger.
- `page.pause()` ouvre l'Inspector de Playwright.
