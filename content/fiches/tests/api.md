---
mot: API
titre: "API"
niveau: 1
voir_aussi: [HTTP, REQUEST, RESPONSE, JSON]
docs:
  - titre: "MDN – Introduction aux API Web"
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction
defis:
  - affirmation: "Une bibliothèque possède elle aussi une API."
    reponse: vrai
    explication: "Ses méthodes publiques en sont une."
    phrase: "Croire qu'une API est forcément sur le web : une bibliothèque en a une aussi."
  - affirmation: "Une API se teste uniquement en cliquant dans un navigateur."
    reponse: faux
    explication: "On l'appelle directement depuis le code."
    phrase: "On la teste sans interface graphique."
---

## Définition

Une API est **l'ensemble des fonctions ou adresses qu'un programme offre aux autres**. La tester vérifie ce contrat sans passer par l'écran.

## Analogie

La carte d'un restaurant : on commande ce qui est proposé sans entrer en cuisine.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('liste des livres', async ({ request }) => {
  const reponse = await request.get('https://exemple.fr/api/livres'); // appel direct
  expect(reponse.ok()).toBeTruthy();
});
```

## Pièges courants

- Croire qu'une API est forcément sur le web : une bibliothèque en a une aussi.
- Ne tester que les requêtes correctes, jamais les refus.

## À retenir

- API : le contrat offert aux autres programmes.
- On la teste sans interface graphique.
