---
mot: NAN
titre: NAN
niveau: 1
voir_aussi: ["NULL", "TRUE"]
docs:
  - titre: "MDN – NaN"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NaN
defis:
  - affirmation: "Number.isNaN() est le test fiable pour détecter NaN."
    reponse: vrai
    explication: "Contrairement à isNaN() global, il ne convertit pas l'argument."
    phrase: "Number.isNaN() est le test fiable pour détecter NaN."
  - affirmation: "typeof NaN renvoie 'NaN'."
    reponse: faux
    explication: "Il renvoie 'number' : NaN est de ce type, même s'il signale un échec."
    phrase: "Croire que typeof NaN indique une erreur : il renvoie 'number'."
---

## Définition

**NaN** (Not a Number) est le résultat d'un calcul numérique impossible, comme 0 / 0. Il est de type number, mais n'est égal à aucune valeur, pas même à lui-même.

## Analogie

Un résultat barré : il existe sur le papier, mais il ne vaut rien de précis.

## En pratique

```javascript
const x = 0 / 0;
console.log(x);               // NaN
console.log(x === x);         // false
console.log(Number.isNaN(x)); // true
```

## Pièges courants

- Tester x === NaN : c'est toujours faux ; utilise Number.isNaN().
- Croire que typeof NaN indique une erreur : il renvoie 'number'.

## À retenir

- NaN n'est égal à rien, pas même à lui-même.
- Number.isNaN() est le test fiable pour détecter NaN.
