---
mot: SPEC
titre: "Spec (spécification)"
niveau: 1
voir_aussi: [CASE, EXPECTED, SUITE]
docs:
  - titre: "Playwright – Writing tests"
    url: https://playwright.dev/docs/writing-tests
defis:
  - affirmation: "Jest et Playwright reconnaissent les fichiers `*.spec.ts`."
    reponse: vrai
    explication: "C'est une convention de nommage reconnue par défaut."
    phrase: "Un fichier `*.spec.ts` contient des tests."
  - affirmation: "Une spec floue suffit pour écrire un bon test."
    reponse: faux
    explication: "Sans attendu précis, on ne sait pas quoi vérifier."
    phrase: "Croire qu'une spec floue suffit : deux personnes écriront deux tests différents."
---

## Définition

Une **spec** est la **description du comportement attendu** d'un logiciel. Les tests la traduisent en vérifications automatiques, et les fichiers de test s'appellent souvent `*.spec.ts`.

## Analogie

La recette d'un plat : elle dit le résultat à obtenir, et on goûte pour comparer.

## En pratique

```javascript
// fichier login.spec.js
const { test, expect } = require('@playwright/test');

test('un visiteur voit le titre', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/); // la règle attendue
});
```

## Pièges courants

- Croire qu'une spec floue suffit : deux personnes écriront deux tests différents.
- Recopier le code dans le test au lieu de partir du comportement attendu.

## À retenir

- La spec dit ce que le logiciel doit faire.
- Un fichier `*.spec.ts` contient des tests.
