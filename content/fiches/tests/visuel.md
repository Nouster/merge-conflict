---
mot: VISUEL
titre: Test visuel
niveau: 3
voir_aussi: [PLAYWRIGHT, SNAPSHOT, FLAKY]
docs:
  - titre: Playwright – Visual comparisons
    url: https://playwright.dev/docs/test-snapshots
defis:
  - affirmation: "Un test visuel vérifie la logique métier."
    reponse: faux
    explication: "Il vérifie l'apparence : décalage, couleur, police."
    phrase: "Un test visuel vérifie l'apparence, pas la logique."
  - affirmation: "Les polices et l'anticrénelage peuvent varier d'une machine à l'autre."
    reponse: vrai
    explication: "On compare donc sur une même image Docker, avec une tolérance."
    phrase: "On compare sur la même machine ou image, avec une tolérance."
---

## Définition

Un **test visuel** compare une **capture d'écran** à une image de référence, au pixel près ou avec une tolérance. Il attrape ce que les autres tests ne voient pas : un bouton décalé, une couleur changée, un texte coupé.

## Analogie

Le jeu des sept différences : deux images, et on cherche ce qui a changé.

## En pratique

```javascript
// Playwright : comparer la page à sa capture de référence
const { test, expect } = require("@playwright/test");

test("page d'accueil inchangée", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveScreenshot({ maxDiffPixels: 50 });
});
```

## Pièges courants

- Comparer des captures prises sur des machines différentes : les polices diffèrent.
- Inclure des éléments qui changent (date, animation) dans la capture.

## À retenir

- Un test visuel vérifie l'apparence, pas la logique.
- On compare sur la même machine ou image, avec une tolérance.
