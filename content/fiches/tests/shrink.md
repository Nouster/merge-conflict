---
mot: SHRINK
titre: Shrinking
niveau: 2
voir_aussi: [RANDOM, SEED, DATA, DEBUG]
docs:
  - titre: jqwik – User Guide
    url: https://jqwik.net/docs/current/user-guide.html
defis:
  - affirmation: "La réduction cherche une donnée plus simple qui échoue encore."
    reponse: vrai
    explication: "Le cas devient lisible."
    phrase: "La réduction cherche une donnée plus simple qui échoue encore."
  - affirmation: "Le contre-exemple réduit est toujours le plus petit possible."
    reponse: faux
    explication: "C'est une recherche, sans garantie absolue."
    phrase: "Croire que le résultat réduit est toujours le plus petit possible."
---

## Définition

Quand un test à données générées échoue, le shrinking **cherche un contre-exemple plus simple** qui échoue encore. Le débogage part alors d'un cas lisible.

## Analogie

Retirer un à un les ingrédients d'un plat raté pour trouver celui qui gâte tout.

## En pratique

```javascript
const fc = require('fast-check');

fc.assert(
  fc.property(fc.integer({ min: 0 }), (n) => n < 100), // échoue exprès
); // le contre-exemple est réduit à 100
```

## Pièges courants

- Déboguer la première valeur géante au lieu de lire le cas réduit.
- Croire que le résultat réduit est toujours le plus petit possible.

## À retenir

- La réduction cherche une donnée plus simple qui échoue encore.
- Noter la graine pour rejouer.
