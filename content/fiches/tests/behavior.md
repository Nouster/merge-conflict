---
mot: BEHAVIOR
titre: "Comportement"
niveau: 2
voir_aussi: [EXPECTED, OUTPUT, SPEC, GHERKIN]
docs:
  - titre: "Playwright – Best Practices"
    url: https://playwright.dev/docs/best-practices
defis:
  - affirmation: "Tester des méthodes privées rend le test fragile."
    reponse: vrai
    explication: "Il suit l'implémentation, pas le résultat."
    phrase: "Tester des méthodes privées : le test casse dès qu'on réorganise le code."
  - affirmation: "Une ligne couverte prouve que le résultat est vérifié."
    reponse: faux
    explication: "La couverture dit seulement que la ligne a été exécutée."
    phrase: "Confondre couverture et comportement : une ligne exécutée n'est pas un résultat vérifié."
---

## Définition

Le comportement est **ce que le code fait, vu de l'extérieur** : ses résultats et ses effets. Un test qui s'y limite survit aux refactorings, contrairement à celui qui suit les détails internes.

## Analogie

Au restaurant, on juge le plat servi, pas l'ordre dans lequel le cuisinier a sorti ses casseroles.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('ajoute une tâche à la liste', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.getByLabel('Nouvelle tâche').fill('Relire');
  await page.getByRole('button', { name: 'Ajouter' }).click();
  // on vérifie ce que voit l'utilisateur, pas l'état interne
  await expect(page.getByRole('listitem')).toHaveText('Relire');
});
```

## Pièges courants

- Tester des méthodes privées : le test casse dès qu'on réorganise le code.
- Confondre couverture et comportement : une ligne exécutée n'est pas un résultat vérifié.

## À retenir

- Tester le quoi, pas le comment.
- Un refactoring sans changement visible ne doit casser aucun test.
