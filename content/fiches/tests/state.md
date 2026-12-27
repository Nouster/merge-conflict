---
mot: STATE
titre: "État (state)"
niveau: 3
voir_aussi: [SIDEEFFECT, SESSION, SETUP]
docs:
  - titre: "Playwright – Authentication"
    url: https://playwright.dev/docs/auth
defis:
  - affirmation: "`storageState` permet de réutiliser une connexion sans repasser par le formulaire."
    reponse: vrai
    explication: "Les cookies sont rechargés."
    phrase: "`storageState` enregistre cookies et stockage local."
  - affirmation: "Le fichier de session peut être commité sans risque."
    reponse: faux
    explication: "Il contient des jetons."
    phrase: "Commiter `auth.json`, qui contient des jetons de session."
---

## Définition

L'**état** est **l'ensemble des données qu'un programme garde à un instant donné**. Un test fiable part d'un état connu et ne dépend pas de celui laissé par un autre.

## Analogie

Une partie d'échecs sauvegardée : la position décide des coups possibles.

## En pratique

```javascript
import { test as setup } from '@playwright/test';

setup('connexion', async ({ page }) => {
  await page.goto('https://example.com/login');
  await page.getByLabel('Email').fill('ada@example.com');
  await page.getByRole('button', { name: 'Entrer' }).click();
  await page.waitForURL('**/accueil');
  await page.context().storageState({ path: 'auth.json' }); // état sauvegardé
});
```

## Pièges courants

- Enchaîner des tests qui comptent sur l'état laissé par le précédent.
- Commiter `auth.json`, qui contient des jetons de session.

## À retenir

- Partir d'un état connu.
- `storageState` enregistre cookies et stockage local.
