---
mot: SESSION
titre: Session
niveau: 2
voir_aussi: [COOKIE, SETUP, ISOLATION]
docs:
  - titre: Playwright – Authentication
    url: https://playwright.dev/docs/auth
defis:
  - affirmation: "Enregistrer l'état de connexion accélère la suite."
    reponse: vrai
    explication: "Les tests suivants sautent le formulaire."
    phrase: "Enregistrer l'état de connexion accélère la suite."
  - affirmation: "Le fichier d'état de connexion peut être commité sans risque."
    reponse: faux
    explication: "Il contient des jetons utilisables par n'importe qui."
    phrase: "Commiter le fichier d'état : il contient des jetons utilisables."
---

## Définition

Une **session** est **l'état conservé entre plusieurs requêtes d'un même utilisateur**, souvent retrouvé grâce à un cookie. En test, on peut l'enregistrer une fois puis la réutiliser pour éviter de repasser par la connexion.

## Analogie

Le bracelet d'un festival : on montre son billet une fois, puis le bracelet suffit à l'entrée.

## En pratique

```javascript
const { test } = require('@playwright/test');

test('enregistre la connexion', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('E-mail').fill('ada@example.com');
  await page.getByLabel('Mot de passe').fill('secret');
  await page.getByRole('button', { name: 'Entrer' }).click();
  await page.waitForURL('/accueil');
  await page.context().storageState({ path: 'auth.json' }); // cookies et localStorage
});
```

## Pièges courants

- Partager un même compte modifiable entre des tests parallèles : ils se perturbent.
- Commiter le fichier d'état : il contient des jetons utilisables.

## À retenir

- Une session relie les requêtes d'un même utilisateur.
- Enregistrer l'état de connexion accélère la suite.
