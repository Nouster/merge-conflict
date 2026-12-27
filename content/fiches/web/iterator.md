---
mot: ITERATOR
titre: ITERATOR
niveau: 1
voir_aussi: [ARRAY, MAP]
docs:
  - titre: "MDN – Protocole itérateur"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols
defis:
  - affirmation: "Un itérateur avance grâce à sa méthode next()."
    reponse: vrai
    explication: "Chaque appel renvoie la valeur suivante, avec done pour la fin."
    phrase: "next() renvoie { value, done } à chaque appel."
  - affirmation: "Un tableau est un itérateur : il possède une méthode next()."
    reponse: faux
    explication: "C'est un itérable ; son itérateur est obtenu avec Symbol.iterator."
    phrase: "Croire qu'un tableau est lui-même un itérateur : c'est un itérable, qui fournit un itérateur."
---

## Définition

Un **itérateur** est un objet qui parcourt une collection, élément après élément, grâce à sa méthode next(). Chaque appel renvoie { value, done }, et done passe à true à la fin.

## Analogie

Un marque-page qui retient où tu en es, et avance d'une page à chaque demande.

## En pratique

```javascript
const it = ['a', 'b'][Symbol.iterator]();
console.log(it.next()); // { value: 'a', done: false }
console.log(it.next()); // { value: 'b', done: false }
```

## Pièges courants

- Oublier qu'un itérateur s'épuise : une fois done à true, next() ne recommence pas.
- Croire qu'un tableau est lui-même un itérateur : c'est un itérable, qui fournit un itérateur.

## À retenir

- next() renvoie { value, done } à chaque appel.
- for...of utilise l'itérateur sans que tu l'écrives.
