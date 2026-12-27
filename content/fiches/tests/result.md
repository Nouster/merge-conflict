---
mot: RESULT
titre: "Résultat obtenu"
niveau: 1
voir_aussi: [EXPECTED, ACTUAL, ASSERTION, OUTPUT]
docs:
  - titre: "JUnit – Assertions"
    url: https://docs.junit.org/5.13.0/user-guide/#writing-tests-assertions
defis:
  - affirmation: "Inverser valeur attendue et valeur obtenue rend le message d'échec trompeur."
    reponse: vrai
    explication: "Le message présente alors l'une à la place de l'autre."
    phrase: "Inverser le résultat obtenu et la valeur attendue : le message d'échec devient trompeur."
  - affirmation: "Appeler le code testé suffit, même sans vérifier ce qu'il renvoie."
    reponse: faux
    explication: "Sans vérification, le test ne prouve presque rien."
    phrase: "Appeler le code testé sans jamais vérifier ce qu'il renvoie."
---

## Définition

Le résultat est **ce que le code testé a réellement produit**. Le test le compare à la valeur attendue pour décider s'il réussit ou échoue.

## Analogie

La note rendue par la balance : on la compare au poids annoncé sur le paquet.

## En pratique

```javascript
const { test, expect } = require('@jest/globals');

const add = (a, b) => a + b;

test('addition', () => {
  const result = add(2, 3); // ce que le code produit
  expect(result).toBe(5);
});
```

## Pièges courants

- Inverser le résultat obtenu et la valeur attendue : le message d'échec devient trompeur.
- Appeler le code testé sans jamais vérifier ce qu'il renvoie.

## À retenir

- Résultat = ce que le code a produit.
- On le compare à la valeur attendue.
