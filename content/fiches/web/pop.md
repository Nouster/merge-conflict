---
mot: POP
titre: POP
niveau: 1
voir_aussi: [ARRAY, CONCAT]
docs:
  - titre: "MDN – Array.prototype.pop()"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop
defis:
  - affirmation: "Sur un tableau vide, pop() renvoie undefined."
    reponse: vrai
    explication: "Il n'y a rien à retirer, et aucune erreur n'est levée."
    phrase: "Sur un tableau vide, pop() renvoie undefined."
  - affirmation: "pop() renvoie le tableau privé de son dernier élément."
    reponse: faux
    explication: "pop() renvoie l'élément retiré, pas le tableau."
    phrase: "Croire que pop renvoie le tableau : il renvoie l'élément retiré."
---

## Définition

**pop()** retire le dernier élément d'un tableau, modifie le tableau sur place et renvoie cet élément. Sur un tableau vide, il renvoie undefined.

## Analogie

Une pile d'assiettes : on retire celle du dessus, c'est la dernière posée.

## En pratique

```javascript
const pile = ['a', 'b', 'c'];
const dernier = pile.pop(); // 'c'
console.log(pile);           // [ 'a', 'b' ]
```

## Pièges courants

- Croire que pop renvoie le tableau : il renvoie l'élément retiré.
- Oublier que pop modifie le tableau : l'original perd son dernier élément.

## À retenir

- pop() retire et renvoie le dernier élément.
- Sur un tableau vide, pop() renvoie undefined.
