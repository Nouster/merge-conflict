---
mot: ENDPOINT
titre: "Endpoint"
niveau: 2
voir_aussi: [API, REQUEST, RESPONSE, STATUS]
docs:
  - titre: "Playwright – API testing"
    url: https://playwright.dev/docs/api-testing
defis:
  - affirmation: "Les réponses 400, 401 ou 404 méritent aussi des tests."
    reponse: vrai
    explication: "Elles font partie du contrat."
    phrase: "Ne tester que le cas 200 et oublier 400, 401 ou 404."
  - affirmation: "Vérifier le statut suffit, le corps de la réponse est sans importance."
    reponse: faux
    explication: "Un 200 peut renvoyer un contenu faux."
    phrase: "Vérifier le statut sans regarder le corps de la réponse."
---

## Définition

Un endpoint est **une adresse d'API associée à une opération**, comme `GET /users/42`. Un test d'intégration l'appelle puis vérifie le statut et le corps de la réponse.

## Analogie

Les guichets d'une mairie : chacun traite une demande précise.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('GET /users/42 répond 200', async ({ request }) => {
  const reponse = await request.get('http://localhost:3000/users/42'); // l'endpoint
  expect(reponse.status()).toBe(200);
  expect(await reponse.json()).toMatchObject({ id: 42 });
});
```

## Pièges courants

- Ne tester que le cas 200 et oublier 400, 401 ou 404.
- Vérifier le statut sans regarder le corps de la réponse.

## À retenir

- Méthode et chemin identifient l'opération.
- Tester le succès et les erreurs.
