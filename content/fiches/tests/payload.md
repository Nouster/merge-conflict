---
mot: PAYLOAD
titre: "Payload"
niveau: 3
voir_aussi: [REQUEST, RESPONSE, JSON, API]
docs:
  - titre: "MDN – 413 Content Too Large"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/413
defis:
  - affirmation: "Il faut tester les champs absents et les corps trop grands."
    reponse: vrai
    explication: "Les limites révèlent les défauts."
    phrase: "Tester les champs absents, vides et trop grands."
  - affirmation: "Un bon code HTTP garantit que le contenu renvoyé est correct."
    reponse: faux
    explication: "Le code ne dit rien des valeurs."
    phrase: "Tester seulement le code HTTP sans vérifier le contenu renvoyé."
---

## Définition

La payload est **le contenu utile transporté par un message**, sans les en-têtes ni l'enveloppe. Les tests d'API vérifient surtout sa forme et ses valeurs limites.

## Analogie

La lettre dans l'enveloppe : l'adresse sert au trajet, le texte est ce qui compte.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('refuse un corps sans nom', async ({ request }) => {
  const reponse = await request.post('/api/users', {
    data: { email: 'ada@example.com' }, // la payload
  });
  expect(reponse.status()).toBe(400);
});
```

## Pièges courants

- Tester seulement le code HTTP sans vérifier le contenu renvoyé.
- Construire la payload avec des données partagées que d'autres tests modifient.

## À retenir

- Tester les champs absents, vides et trop grands.
- Un contrat fixe la forme attendue.
