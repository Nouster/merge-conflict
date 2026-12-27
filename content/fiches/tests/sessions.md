---
mot: SESSIONS
titre: "Sessions utilisateur en test"
niveau: 3
voir_aussi: [SESSION, COOKIE, STATE, ISOLATE]
docs:
  - titre: "Playwright – Authentication"
    url: https://playwright.dev/docs/auth
defis:
  - affirmation: "Deux contextes de navigateur ne partagent pas leurs cookies."
    reponse: vrai
    explication: "Chaque contexte est isolé."
    phrase: "Un contexte de navigateur isole cookies et stockage."
  - affirmation: "Le fichier d'état d'authentification peut être versionné sans risque."
    reponse: faux
    explication: "Il contient des jetons."
    phrase: "Versionner le fichier d'état d'authentification : il contient des jetons."
---

## Définition

Les sessions **gardent l'état de connexion d'un utilisateur entre plusieurs requêtes**. Partagées entre tests, elles créent des dépendances à l'ordre d'exécution.

## Analogie

Des bracelets d'entrée : si les visiteurs se les prêtent, on ne sait plus qui fait quoi.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('deux utilisateurs séparés', async ({ browser }) => {
  const ada = await browser.newContext();  // cookies isolés
  const alan = await browser.newContext();
  const page = await ada.newPage();
  await page.goto('/connexion');
  expect(await alan.cookies()).toHaveLength(0);
  await ada.close();
  await alan.close();
});
```

## Pièges courants

- Réutiliser le même compte dans des tests parallèles qui modifient ses données.
- Versionner le fichier d'état d'authentification : il contient des jetons.

## À retenir

- Un contexte de navigateur isole cookies et stockage.
- Un état enregistré évite de rejouer la connexion.
