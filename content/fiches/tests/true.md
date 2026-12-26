---
mot: "TRUE"
titre: "true (vrai)"
niveau: 1
voir_aussi: [BOOLEAN, ASSERTTRUE, TOBE]
docs:
  - titre: "Jest – Expect"
    url: https://jestjs.io/docs/expect
defis:
  - affirmation: "`toBe(true)` est plus strict que `toBeTruthy()`."
    reponse: vrai
    explication: "`toBeTruthy()` accepte aussi `1`."
    phrase: "`toBe(true)` est plus strict que `toBeTruthy()`."
  - affirmation: "La chaîne `\"true\"` est la même chose que le booléen `true`."
    reponse: faux
    explication: "L'une est un texte, l'autre un booléen."
    phrase: "Confondre `true` avec la chaîne `\"true\"`, qui est un texte."
---

## Définition

`true` est l'une des deux valeurs d'un booléen : il veut dire **la condition est vraie**. Un test compare souvent un résultat à cette valeur pour confirmer une règle.

## Analogie

Un interrupteur allumé : il n'y a que deux positions, et celle-ci dit oui.

## En pratique

```javascript
const majeur = (age) => age >= 18;

test('18 ans est majeur', () => {
  expect(majeur(18)).toBe(true); // strictement true
});
```

## Pièges courants

- Confondre `true` avec la chaîne `"true"`, qui est un texte.
- Utiliser `toBeTruthy()` quand on veut exactement `true`.

## À retenir

- Un booléen vaut `true` ou `false`.
- `toBe(true)` est plus strict que `toBeTruthy()`.
