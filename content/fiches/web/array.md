---
mot: ARRAY
titre: ARRAY
niveau: 1
voir_aussi: [OBJECT, MAP]
docs:
  - titre: "MDN – Array"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
defis:
  - affirmation: "Les indices d'un tableau commencent à 0."
    reponse: vrai
    explication: "Le premier élément est à l'indice 0, le dernier à length - 1."
    phrase: "Les indices commencent à 0."
  - affirmation: "typeof renvoie 'array' pour un tableau."
    reponse: faux
    explication: "typeof renvoie 'object' ; Array.isArray() permet de distinguer le tableau."
    phrase: "Croire que typeof d'un tableau vaut 'array' : il renvoie 'object' ; utilise Array.isArray()."
---

## Définition

Un **tableau** (array) est une liste ordonnée d'éléments, accessibles par leur indice à partir de 0. Il peut contenir des valeurs de types différents.

## Analogie

Une rangée de casiers numérotés : chaque casier garde une valeur, en partant du numéro 0.

## En pratique

```javascript
const fruits = ['pomme', 'poire'];
fruits.push('fraise');
console.log(fruits.length); // 3
```

## Pièges courants

- Croire que typeof d'un tableau vaut 'array' : il renvoie 'object' ; utilise Array.isArray().
- Comparer deux tableaux avec == : on compare les références, pas le contenu.

## À retenir

- Les indices commencent à 0.
- length donne le nombre d'éléments.
