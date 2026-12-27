---
mot: ARG
titre: "Arg (argument unique)"
niveau: 1
voir_aussi: [ARGS, ENV, PAGE]
docs:
  - titre: "Playwright – Évaluer du JavaScript"
    url: https://playwright.dev/docs/evaluating
defis:
  - affirmation: "La fonction s'exécute dans la page, pas dans le test."
    reponse: vrai
    explication: "Elle tourne dans le navigateur."
    phrase: "La fonction s'exécute dans la page, pas dans le test."
  - affirmation: "La fonction de `page.evaluate` voit directement les variables du test."
    reponse: faux
    explication: "Il faut les transmettre en argument."
    phrase: "Utiliser une variable du test dans la fonction sans la passer : elle n'existe pas dans la page."
---

## Définition

Un **arg** est **une valeur transmise à une fonction** au moment de l'appel. Avec `page.evaluate`, c'est ainsi qu'une donnée du test parvient à la fonction exécutée dans la page.

## Analogie

Un colis glissé par le guichet : ce qui n'y passe pas reste du côté du test.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('passer une valeur', async ({ page }) => {
  const nom = 'Ada';
  const texte = await page.evaluate((n) => 'Salut ' + n, nom); // arg
  expect(texte).toBe('Salut Ada');
});
```

## Pièges courants

- Utiliser une variable du test dans la fonction sans la passer : elle n'existe pas dans la page.
- Passer plusieurs valeurs séparées au lieu d'un seul objet ou tableau.

## À retenir

- `evaluate` accepte une fonction et une valeur.
- La fonction s'exécute dans la page, pas dans le test.
