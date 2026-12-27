---
mot: STUB
titre: Bouchon de test
niveau: 2
voir_aussi: [PACT, ENUM]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - reponse: vrai
    affirmation: "Un stub renvoie des réponses préparées, sans logique réelle."
    explication: "Il remplace la dépendance pendant le test."
    phrase: "Un stub renvoie des réponses préparées, sans logique réelle."
  - reponse: faux
    affirmation: "Un stub vérifie que le code l'appelle bien le bon nombre de fois."
    explication: "Un stub ne vérifie pas les appels qu'on lui fait ; c'est le rôle d'un mock."
    phrase: "Un stub ne vérifie pas les appels qu'on lui fait ; c'est le rôle d'un mock."
---

## Définition

Un **stub** est une fausse dépendance qui renvoie une réponse préparée, sans logique réelle. Dans les tests, il isole le code testé de l'API réelle.

## Analogie

C'est un mannequin de vitrine : il a l'air réel, mais il ne fait rien.

## En pratique

```javascript
const fauxApi = {
  getProduit: () => ({ id: 1, nom: 'Clavier' })
};
```

## Pièges courants

- Un stub ne vérifie pas les appels qu'on lui fait ; c'est le rôle d'un mock.
- Un stub figé peut diverger de l'API réelle, d'où l'intérêt des tests de contrat.

## À retenir

- Un stub renvoie des réponses préparées, sans logique réelle.
- Un stub isole le code testé d'une dépendance externe.
