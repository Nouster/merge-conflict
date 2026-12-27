---
mot: ALERT
titre: Boîtes d'alerte et rôle alert
niveau: 3
voir_aussi: [BROWSER, EVENT, PAGE, ROLE]
docs:
  - titre: Playwright – Dialogs
    url: https://playwright.dev/docs/dialogs
defis:
  - affirmation: "Sans écouteur `dialog`, Playwright ferme la boîte native."
    reponse: vrai
    explication: "C'est le comportement par défaut."
    phrase: "Sans écouteur, Playwright ferme la boîte."
  - affirmation: "Un écouteur `dialog` peut ignorer la boîte sans bloquer la page."
    reponse: faux
    explication: "Il doit l'accepter ou la refuser."
    phrase: "Ajouter un écouteur `dialog` sans accepter ni refuser : la page reste bloquée."
---

## Définition

`window.alert` ouvre une **boîte native qui bloque la page**. Playwright la ferme par défaut ; un écouteur `dialog` permet d'en vérifier le message.

## Analogie

Un vigile qui barre la porte tant qu'on n'a pas lu sa note.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('confirme l’enregistrement', async ({ page }) => {
  let message;
  page.on('dialog', async (boite) => {
    message = boite.message(); // texte de l'alerte
    await boite.accept();
  });
  await page.goto('/profil');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect.poll(() => message).toBe('Enregistré');
});
```

## Pièges courants

- Ajouter un écouteur `dialog` sans accepter ni refuser : la page reste bloquée.
- Confondre la boîte native avec le rôle ARIA `alert` d'un message dans la page.

## À retenir

- Sans écouteur, Playwright ferme la boîte.
- `getByRole('alert')` vise un message dans la page.
