---
mot: STATUS
titre: "Code de statut HTTP"
niveau: 1
voir_aussi: [HTTP, RESPONSE, REQUEST, SERVER]
docs:
  - titre: "MDN – Codes de statut HTTP"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status
defis:
  - affirmation: "Une réponse 200 peut contenir des données fausses."
    reponse: vrai
    explication: "Le statut ne décrit pas la justesse du contenu."
    phrase: "Ne vérifier que le statut : un 200 peut accompagner des données fausses."
  - affirmation: "Les codes 401 et 403 signifient exactement la même chose."
    reponse: faux
    explication: "401 : non identifié ; 403 : identifié mais refusé."
    phrase: "Confondre 401 (non identifié) et 403 (identifié mais pas autorisé)."
---

## Définition

Le statut est le **nombre à trois chiffres d'une réponse HTTP** qui dit comment la requête s'est passée. Un test d'API le vérifie en premier : 2xx signale un succès, 4xx une erreur du client, 5xx une erreur du serveur.

## Analogie

Le tampon sur un colis retourné : « livré », « adresse inconnue » ou « problème au dépôt ».

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('utilisateur inconnu', async ({ request }) => {
  const reponse = await request.get('https://exemple.fr/users/999');
  expect(reponse.status()).toBe(404); // le statut dit « introuvable »
});
```

## Pièges courants

- Ne vérifier que le statut : un 200 peut accompagner des données fausses.
- Confondre 401 (non identifié) et 403 (identifié mais pas autorisé).

## À retenir

- 2xx succès, 4xx erreur du client, 5xx erreur du serveur.
- Vérifier le statut puis le contenu.
