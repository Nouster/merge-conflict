---
mot: CONST
titre: CONST
niveau: 1
voir_aussi: [VARIABLE, ARROW]
docs:
  - titre: "MDN – const"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const
defis:
  - affirmation: "Avec const, on peut ajouter des éléments à un tableau déclaré ainsi."
    reponse: vrai
    explication: "La référence reste la même ; seul son contenu change."
    phrase: "const interdit de réaffecter la variable, pas de modifier son contenu."
  - affirmation: "const rend l'objet qu'il contient totalement immuable."
    reponse: faux
    explication: "Seule la référence est figée ; les propriétés restent modifiables."
    phrase: "Croire qu'un const rend l'objet immuable : seule la référence est figée."
---

## Définition

**const** déclare une variable dont la référence ne peut pas être réaffectée. Le contenu d'un objet ou d'un tableau reste modifiable.

## Analogie

Une plaque de nom vissée sur la porte : le contenu de la pièce peut changer, la plaque reste la même.

## En pratique

```javascript
const ville = 'Lyon';
const liste = [];
liste.push('Paris'); // autorisé
ville = 'Nice';      // TypeError
```

## Pièges courants

- Croire qu'un const rend l'objet immuable : seule la référence est figée.
- Déclarer un const sans valeur initiale : c'est une erreur de syntaxe.

## À retenir

- const interdit de réaffecter la variable, pas de modifier son contenu.
- Une valeur const doit être initialisée dès la déclaration.
