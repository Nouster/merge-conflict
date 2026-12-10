---
mot: SCENARIO
titre: Scénario de bout en bout
niveau: 3
voir_aussi: [PLAYWRIGHT, PYRAMIDE, INTEGRATION]
docs:
  - titre: Martin Fowler – Test Pyramid
    url: https://martinfowler.com/bliki/TestPyramid.html
defis:
  - affirmation: "Il faut un scénario de bout en bout pour chaque règle métier."
    reponse: faux
    explication: "On les réserve aux parcours vitaux : ils sont lents."
    phrase: "On réserve les scénarios aux parcours vitaux."
  - affirmation: "Un scénario rejoue un vrai usage, étape par étape."
    reponse: vrai
    explication: "Comme le ferait un utilisateur."
    phrase: "Un scénario rejoue un vrai usage, étape par étape."
---

## Définition

Un **scénario** rejoue un **vrai parcours** d'utilisateur, étape par étape : créer un compte, se connecter, commander. Il vérifie que tout marche **ensemble**. Lents, on en garde **peu**, pour les parcours vitaux.

## Analogie

Une répétition générale : toute la pièce, dans l'ordre, avec les costumes.

## En pratique

```javascript
// Scénario Playwright : un parcours complet, comme un utilisateur
const { test, expect } = require("@playwright/test");

test("un client commande un livre", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Livres" }).click();
  await page.getByRole("button", { name: "Ajouter au panier" }).first().click();
  await page.getByRole("link", { name: "Panier" }).click();
  await expect(page.getByText("1 article")).toBeVisible();
});
```

## Pièges courants

- Tester chaque règle métier par un scénario complet : la suite devient très lente.
- Écrire des scénarios qui dépendent les uns des autres.

## À retenir

- On réserve les scénarios aux parcours vitaux.
- Un scénario rejoue un vrai usage, étape par étape.
