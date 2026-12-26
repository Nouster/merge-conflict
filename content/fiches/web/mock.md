---
mot: MOCK
titre: "Doublure de test (mock)"
niveau: 2
voir_aussi: [CONTRACT]
docs:
  - titre: "MDN – Glossaire : API"
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - affirmation: "Une réponse de doublure trop éloignée du vrai service peut faire passer un test à tort."
    reponse: vrai
    explication: "Le test valide le comportement simulé, pas celui du service réel."
    phrase: "Figer une réponse qui ne ressemble pas au vrai service : le test passe, la production casse."
  - affirmation: "Un mock et un stub sont strictement équivalents, sans aucune différence."
    reponse: faux
    explication: "Le mock vérifie les appels reçus, le stub se contente de renvoyer une valeur."
    phrase: "Croire que mock et stub sont synonymes : le mock vérifie aussi les appels reçus."
---

## Définition

Un **mock** est une doublure de test : il imite une dépendance (API, service, classe) avec des réponses contrôlées. Il permet de tester un code sans vrai serveur, et peut vérifier les appels qu'il a reçus.

## Analogie

Un simulateur de vol : il reproduit les réponses de l'avion, sans jamais décoller.

## En pratique

```javascript
const service = { getUser: () => ({ id: 1, nom: "Ada" }) };
console.assert(service.getUser().nom === "Ada");
```

## Pièges courants

- Figer une réponse qui ne ressemble pas au vrai service : le test passe, la production casse.
- Croire que mock et stub sont synonymes : le mock vérifie aussi les appels reçus.

## À retenir

- Un mock imite une dépendance pour tester isolément.
- Il peut aussi vérifier les appels qu'il reçoit.
