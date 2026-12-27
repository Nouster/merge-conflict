---
mot: TOBE
titre: "toBe"
niveau: 1
voir_aussi: [TOEQUAL, EXPECT, ASSERTION, EXPECTED]
docs:
  - titre: "Jest – Expect"
    url: https://jestjs.io/docs/expect
defis:
  - affirmation: "Deux objets au même contenu ne passent pas `toBe`."
    reponse: vrai
    explication: "Ce sont deux objets différents en mémoire."
    phrase: "Comparer deux objets au contenu identique avec `toBe` : le test échoue."
  - affirmation: "`toBe` est le meilleur choix pour comparer des décimaux calculés."
    reponse: faux
    explication: "Il faut toBeCloseTo à cause des arrondis."
    phrase: "Comparer des décimaux avec `toBe` au lieu de `toBeCloseTo`."
---

## Définition

`toBe` est le matcher de Jest qui vérifie **que deux valeurs sont identiques** au sens de `Object.is`. Il convient aux nombres, aux textes et aux booléens.

## Analogie

Vérifier que c'est bien la même clé, pas une copie qui lui ressemble.

## En pratique

```javascript
const { test, expect } = require('@jest/globals');

test('identité', () => {
  expect(2 + 2).toBe(4); // même valeur
  expect({ a: 1 }).not.toBe({ a: 1 }); // deux objets distincts
  expect({ a: 1 }).toEqual({ a: 1 }); // même contenu
});
```

## Pièges courants

- Comparer deux objets au contenu identique avec `toBe` : le test échoue.
- Comparer des décimaux avec `toBe` au lieu de `toBeCloseTo`.

## À retenir

- `toBe` pour les valeurs simples.
- `toEqual` pour le contenu d'un objet.
