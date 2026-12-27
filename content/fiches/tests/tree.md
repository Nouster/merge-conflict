---
mot: TREE
titre: Arbre d'accessibilité
niveau: 2
voir_aussi: [LOCATOR, ROLE, VIEW]
docs:
  - titre: "Playwright – Aria snapshots"
    url: https://playwright.dev/docs/aria-snapshots
defis:
  - affirmation: "L'arbre d'accessibilité décrit les rôles et les noms."
    reponse: vrai
    explication: "C'est ce que lit un lecteur d'écran."
    phrase: "Il décrit les rôles et les noms accessibles."
  - affirmation: "Rendre une page accessible complique ses tests."
    reponse: faux
    explication: "Les localisateurs par rôle en profitent."
    phrase: "Une page accessible est aussi plus facile à tester."
---

## Définition

L'**accessibility tree** est la **hiérarchie des rôles et des noms** que le navigateur expose aux lecteurs d'écran. Playwright s'en sert pour les localisateurs par rôle et les instantanés ARIA.

## Analogie

Le plan d'un bâtiment avec le nom des pièces, sans la couleur des murs.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('le menu principal', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('navigation')).toMatchAriaSnapshot(`
    - navigation:
      - link "Accueil"
      - link "Panier"
  `);
});
```

## Pièges courants

- Le confondre avec le DOM : des éléments purement décoratifs n'y figurent pas.
- Mettre à jour un instantané sans lire la différence.

## À retenir

- Il décrit les rôles et les noms accessibles.
- Une page accessible est aussi plus facile à tester.
