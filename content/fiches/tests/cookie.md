---
mot: COOKIE
titre: Cookie
niveau: 2
voir_aussi: [SESSION, HTTP, BROWSER, SERVER]
docs:
  - titre: MDN – Cookies
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies
defis:
  - affirmation: "Un attribut `HttpOnly` empêche le JavaScript de la page de le lire."
    reponse: vrai
    explication: "Il reste envoyé par le navigateur."
    phrase: "Un attribut `HttpOnly` empêche le JavaScript de la page de le lire."
  - affirmation: "Deux contextes Playwright partagent leurs cookies."
    reponse: faux
    explication: "Chaque contexte est isolé."
    phrase: "Chaque contexte Playwright a les siens."
---

## Définition

Un cookie est **une petite donnée que le serveur confie au navigateur**, renvoyée avec les requêtes suivantes. En test, il porte souvent la session : le vider évite qu'un cas hérite du précédent.

## Analogie

Le ticket de vestiaire qu'on présente à chaque retour au comptoir.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('contexte vierge', async ({ context }) => {
  await context.addCookies([{ name: 'theme', value: 'nuit', url: 'https://example.com' }]);
  await context.clearCookies(); // plus aucune trace
  expect(await context.cookies()).toHaveLength(0);
});
```

## Pièges courants

- Partager une session entre des tests qui doivent rester indépendants.
- Enregistrer dans le dépôt un jeton de session réel.

## À retenir

- Un attribut `HttpOnly` empêche le JavaScript de la page de le lire.
- Chaque contexte Playwright a les siens.
