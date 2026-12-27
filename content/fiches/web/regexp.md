---
mot: REGEXP
titre: REGEXP
niveau: 1
voir_aussi: [PARSE, PROMPT]
docs:
  - titre: "MDN – RegExp"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp
defis:
  - affirmation: "Sans ^ et $, un motif ne peut trouver qu'une partie du texte."
    reponse: vrai
    explication: "Le motif cherche n'importe où dans la chaîne, sauf si on l'ancre."
    phrase: "Oublier les ancres ^ et $ : le motif cherche alors une partie du texte, pas tout le texte."
  - affirmation: "Une regexp ne peut jamais se figer, même mal écrite."
    reponse: faux
    explication: "Un motif mal écrit peut provoquer un retour arrière catastrophique, appelé ReDoS."
    phrase: "Écrire un motif trop complexe : un retour arrière catastrophique peut figer la page (ReDoS)."
---

## Définition

Une **expression régulière** (regexp) décrit un motif de texte, comme « une suite de chiffres », pour le chercher ou le valider. Elle se teste avec test() ou exec().

## Analogie

Un pochoir : la forme se repère dans le texte, sans que le texte soit recopié.

## En pratique

```javascript
const motif = /^\d+$/;
console.log(motif.test('2026')); // true
console.log(motif.test('12a'));  // false
```

## Pièges courants

- Oublier les ancres ^ et $ : le motif cherche alors une partie du texte, pas tout le texte.
- Écrire un motif trop complexe : un retour arrière catastrophique peut figer la page (ReDoS).

## À retenir

- Une regexp décrit un motif ; elle ne contient pas de texte.
- Avec ^ et $, le motif doit couvrir toute la chaîne.
