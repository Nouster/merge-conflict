---
mot: ROW
titre: "Ligne de table en test"
niveau: 3
voir_aussi: [TABLE, COLUMN, DATABASE, COUNT]
docs:
  - titre: "MDN – ARIA row role"
    url: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/row_role
defis:
  - affirmation: "Cibler une ligne par son contenu est plus stable que par sa position."
    reponse: vrai
    explication: "La position change avec le tri."
    phrase: "Cibler une ligne par son contenu."
  - affirmation: "Sans `ORDER BY`, l'ordre des lignes est garanti."
    reponse: faux
    explication: "La base peut les renvoyer dans un autre ordre."
    phrase: "Supposer un ordre des lignes sans `ORDER BY`."
---

## Définition

Une row est **un enregistrement d'une table, ou une ligne d'un tableau à l'écran**. Les lignes laissées par un test faussent les comptages du suivant.

## Analogie

Un registre commun : une ligne oubliée change le total du lendemain.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('liste les clients', async ({ page }) => {
  await page.goto('/clients');
  // cibler la ligne par son contenu, pas par sa position
  const ligne = page.getByRole('row', { name: /Ada/ });
  await expect(ligne).toBeVisible();
});
```

## Pièges courants

- Supposer un ordre des lignes sans `ORDER BY`.
- Vérifier un nombre total de lignes dans une base partagée.

## À retenir

- Créer ses données et les annuler après le test.
- Cibler une ligne par son contenu.
