---
mot: ACCESS
titre: "Contrôle et mode d'accès"
niveau: 3
voir_aussi: [ROLE, STATUS, TOKEN, SESSION]
docs:
  - titre: "MDN – 403 Forbidden"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403
defis:
  - affirmation: "Le contrôle des droits se fait côté serveur."
    reponse: vrai
    explication: "Un client peut être contourné."
    phrase: "Le contrôle se fait côté serveur."
  - affirmation: "Tester le seul compte administrateur suffit à vérifier les droits."
    reponse: faux
    explication: "Les refus ne sont pas couverts."
    phrase: "Ne tester que le compte administrateur."
---

## Définition

L'accès désigne **le droit de lire ou modifier une ressource**. On teste les refus autant que les succès, et JUnit distingue la lecture seule de l'écriture.

## Analogie

Un badge d'entreprise : il ouvre certaines portes et pas d'autres.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('un visiteur ne voit pas l’admin', async ({ request }) => {
  const reponse = await request.get('/api/admin/users');
  // sans identité, l'accès est refusé
  expect([401, 403]).toContain(reponse.status());
});
```

## Pièges courants

- Ne tester que le compte administrateur.
- Confondre 401, identité absente ou invalide, et 403, droit insuffisant.

## À retenir

- Tester aussi ce qui doit être refusé.
- Le contrôle se fait côté serveur.
