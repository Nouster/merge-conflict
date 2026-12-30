---
mot: CONCAT
titre: CONCAT
niveau: 1
voir_aussi: [ARRAY, POP]
docs:
  - titre: "MDN – Array.prototype.concat()"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/concat
defis:
  - affirmation: "concat renvoie une copie assemblée, sans toucher à l'original."
    reponse: vrai
    explication: "Le tableau d'origine reste identique après l'appel."
    phrase: "concat renvoie une copie assemblée, sans toucher à l'original."
  - affirmation: "concat ajoute les éléments au tableau d'origine."
    reponse: faux
    explication: "C'est push() qui modifie le tableau sur place."
    phrase: "Croire que concat modifie le tableau d'origine : il renvoie un nouveau tableau."
---

## Définition

**concat** assemble deux textes ou deux tableaux bout à bout et renvoie un nouveau résultat. La valeur d'origine n'est jamais modifiée.

## Analogie

Coller deux bandes de papier pour en faire une nouvelle, sans toucher aux originales.

## En pratique

```javascript
const a = [1, 2];
const b = a.concat([3, 4]);
console.log(b); // [1, 2, 3, 4]
console.log(a); // [1, 2]
```

## Pièges courants

- Croire que concat modifie le tableau d'origine : il renvoie un nouveau tableau.
- Confondre avec push, qui modifie le tableau sur place.

## À retenir

- concat renvoie une copie assemblée, sans toucher à l'original.
- Pour du texte, concat donne le même résultat que l'opérateur +.
