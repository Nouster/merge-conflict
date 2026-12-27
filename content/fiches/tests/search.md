---
mot: SEARCH
titre: "Recherche"
niveau: 1
voir_aussi: [LOCATOR, VISIBLE, FORM, PAGE]
docs:
  - titre: "Playwright – Locators"
    url: https://playwright.dev/docs/locators
defis:
  - affirmation: "Il faut aussi tester une recherche sans résultat."
    reponse: vrai
    explication: "C'est un cas fréquent."
    phrase: "On teste aussi le cas sans résultat."
  - affirmation: "Cibler par une classe CSS est le choix le plus stable."
    reponse: faux
    explication: "Ces classes changent souvent."
    phrase: "Cibler le champ par une classe CSS qui change au moindre remaniement."
---

## Définition

La recherche (**search**) consiste à **retrouver un texte ou un élément** : dans le code avec l'éditeur, ou dans une page avec un locator. Un test de recherche vérifie les résultats affichés.

## Analogie

Demander un livre au bibliothécaire en donnant son titre.

## En pratique

```javascript
import { test } from '@playwright/test';

test('recherche', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('searchbox').fill('pain'); // le champ de recherche
});
```

## Pièges courants

- Cibler le champ par une classe CSS qui change au moindre remaniement.
- Ne tester que la recherche qui trouve, jamais celle sans résultat.

## À retenir

- On cible le champ par son rôle `searchbox`.
- On teste aussi le cas sans résultat.
