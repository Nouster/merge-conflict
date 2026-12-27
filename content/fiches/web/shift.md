---
mot: SHIFT
titre: shift() (tableau)
niveau: 1
voir_aussi: [EMPTY, INDEX]
docs:
  - titre: MDN – Array.prototype.shift()
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift
defis:
  - affirmation: "shift() modifie le tableau d'origine."
    reponse: vrai
    explication: "L'élément retiré disparaît du tableau, qui est raccourci d'un élément."
    phrase: "Le tableau d'origine est modifié."
  - affirmation: "shift() renvoie le tableau complet sans le modifier."
    reponse: faux
    explication: "Il renvoie l'élément retiré et modifie le tableau."
    phrase: "Croire que shift() renvoie le tableau : il renvoie l'élément retiré."
---

## Définition

`shift()` retire le **premier élément** d'un tableau et le renvoie ; le tableau est modifié et raccourci d'un élément. S'il est vide, la méthode renvoie `undefined`.

## Analogie

La file d'attente d'un guichet : la première personne sort, les autres avancent d'un rang.

## En pratique

```javascript
const file = ["Ana", "Bo", "Cy"];
const premier = file.shift();
console.log(premier); // Ana
console.log(file.length); // 2
```

## Pièges courants

- Croire que shift() renvoie le tableau : il renvoie l'élément retiré.
- Utiliser shift() sans voir qu'il modifie le tableau d'origine.

## À retenir

- shift() retire et renvoie le premier élément.
- Le tableau d'origine est modifié.
