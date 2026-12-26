---
mot: VIEWPORT
titre: Viewport
niveau: 2
voir_aussi: [BROWSER, PAGE, SCREENSHOT, HEADLESS]
docs:
  - titre: Playwright – Emulation
    url: https://playwright.dev/docs/emulation
defis:
  - affirmation: "Fixer la taille du viewport rend les tests reproductibles."
    reponse: vrai
    explication: "La mise en page ne dépend plus de la machine."
    phrase: "Fixer sa taille rend les tests reproductibles."
  - affirmation: "Réduire la zone d'affichage suffit à simuler un téléphone."
    reponse: faux
    explication: "Un profil d'appareil règle aussi le tactile et l'agent utilisateur."
    phrase: "Croire que réduire la zone d'affichage suffit à simuler un téléphone : le tactile et l'agent utilisateur manquent."
---

## Définition

Le **viewport** est la **zone de la fenêtre où la page s'affiche**, distincte de l'écran physique. La mise en page responsive s'y adapte, d'où l'intérêt de tester plusieurs tailles.

## Analogie

La fenêtre d'un train : le paysage est vaste, on n'en voit que ce que le cadre laisse voir.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test.use({ viewport: { width: 390, height: 844 } }); // format téléphone

test('affiche le menu compact', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible();
});
```

## Pièges courants

- Croire que réduire la zone d'affichage suffit à simuler un téléphone : le tactile et l'agent utilisateur manquent.
- Comparer des captures prises à des tailles différentes.

## À retenir

- Le viewport n'est pas l'écran.
- Fixer sa taille rend les tests reproductibles.
