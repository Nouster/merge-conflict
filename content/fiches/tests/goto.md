---
mot: GOTO
titre: page.goto
niveau: 2
voir_aussi: [PAGE, URL, LOCATOR]
docs:
  - titre: Playwright – Page
    url: https://playwright.dev/docs/api/class-page
defis:
  - affirmation: "Le statut HTTP se vérifie sur la réponse renvoyée par la navigation."
    reponse: vrai
    explication: "La méthode retourne la réponse principale."
    phrase: "Le statut HTTP se vérifie sur la réponse renvoyée par la navigation."
  - affirmation: "Une page 404 fait échouer la navigation toute seule."
    reponse: faux
    explication: "Un code HTTP valide ne lève pas d'erreur."
    phrase: "Croire qu'une page 404 fait échouer la navigation toute seule."
---

## Définition

`page.goto` **charge directement une adresse** dans l'onglet et attend par défaut l'événement `load`. C'est le point de départ habituel d'un test de bout en bout.

## Analogie

Taper l'adresse dans la barre du navigateur au lieu de suivre des liens.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('panier vide', async ({ page }) => {
  const reponse = await page.goto('https://playwright.dev/'); // navigation directe
  expect(reponse.status()).toBe(200);
});
```

## Pièges courants

- Croire qu'une page 404 fait échouer la navigation toute seule.
- Ajouter une pause fixe après la navigation au lieu d'attendre un élément.

## À retenir

- Le statut HTTP se vérifie sur la réponse renvoyée par la navigation.
- Une `baseURL` permet des chemins courts.
