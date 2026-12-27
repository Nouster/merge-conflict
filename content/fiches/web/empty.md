---
mot: EMPTY
titre: Vide (empty)
niveau: 1
voir_aussi: [NOCONTENT, INDEX]
docs:
  - titre: MDN – Array.length
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length
defis:
  - affirmation: "Un tableau vide est considéré comme vrai dans une condition JavaScript."
    reponse: vrai
    explication: "Tout objet, même vide, est truthy ; il faut tester length pour savoir s'il est vide."
    phrase: "Tester `if (liste)` pour savoir si elle est vide : un tableau vide reste truthy."
  - affirmation: "Une chaîne vide et null désignent exactement la même chose."
    reponse: faux
    explication: "L'une est du texte sans caractère, l'autre l'absence de valeur."
    phrase: "Confondre une chaîne vide et `null` : l'une est du texte, l'autre une absence de valeur."
---

## Définition

Un contenu **vide** ne contient aucun élément : un tableau sans valeur, une chaîne sans caractère ou une réponse sans corps. Vide n'est pas absent : `null` signifie qu'il n'y a pas de valeur du tout.

## Analogie

Une boîte aux lettres vide n'est pas fermée : elle existe, mais elle ne contient rien.

## En pratique

```javascript
const panier = [];
console.log(panier.length); // 0
```

## Pièges courants

- Tester `if (liste)` pour savoir si elle est vide : un tableau vide reste truthy.
- Confondre une chaîne vide et `null` : l'une est du texte, l'autre une absence de valeur.

## À retenir

- Vide signifie zéro élément, pas absence de valeur.
- En JavaScript, on mesure le contenu avec length.
