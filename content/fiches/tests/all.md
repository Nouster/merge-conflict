---
mot: ALL
titre: "beforeAll et afterAll"
niveau: 1
voir_aussi: [AFTERALL, AFTEREACH, SETUP, TEARDOWN]
docs:
  - titre: "Jest – Setup and Teardown"
    url: https://jestjs.io/docs/setup-teardown
defis:
  - affirmation: "Un état préparé une seule fois peut rendre les tests dépendants entre eux."
    reponse: vrai
    explication: "Une modification reste visible des suivants."
    phrase: "Modifier dans un test l'état préparé une seule fois : les suivants en dépendent."
  - affirmation: "`beforeAll` s'exécute avant chacun des tests."
    reponse: faux
    explication: "C'est `beforeEach` qui le fait."
    phrase: "Confondre `beforeAll` (une fois) et `beforeEach` (avant chaque test)."
---

## Définition

Dans `beforeAll`, le suffixe « All » signifie que le code tourne **une seule fois pour tous les tests** du groupe. `beforeEach`, lui, se répète avant chaque test.

## Analogie

Chauffer le four une fois pour toute la fournée, pas avant chaque biscuit.

## En pratique

```javascript
const { test, expect, beforeAll } = require('@jest/globals');

let base;
beforeAll(() => { base = [1, 2]; }); // une seule fois

test('taille', () => expect(base).toHaveLength(2));
test('premier', () => expect(base[0]).toBe(1));
```

## Pièges courants

- Modifier dans un test l'état préparé une seule fois : les suivants en dépendent.
- Confondre `beforeAll` (une fois) et `beforeEach` (avant chaque test).

## À retenir

- All : une fois ; Each : à chaque test.
- Attention à l'état partagé.
