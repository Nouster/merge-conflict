---
mot: SAMPLE
titre: Sample (échantillon)
niveau: 2
voir_aussi: [DATA, RANDOM, SEED, EDGE]
docs:
  - titre: jqwik – User Guide
    url: https://jqwik.net/docs/current/user-guide.html
defis:
  - affirmation: "Un échantillon réussi ne prouve pas que tous les cas passent."
    reponse: vrai
    explication: "Les valeurs non tirées restent inconnues."
    phrase: "Un échantillon ne prouve pas tout."
  - affirmation: "Les valeurs moyennes suffisent à bien échantillonner."
    reponse: faux
    explication: "Les bugs se logent souvent aux extrêmes."
    phrase: "Choisir les valeurs aux frontières."
---

## Définition

Un échantillon est **un petit ensemble tiré d'un domaine trop vaste** pour être testé en entier. Il sert à essayer le code ou à regarder ce qu'un générateur produit.

## Analogie

Goûter une cuillère de soupe au lieu de boire toute la marmite.

## En pratique

```javascript
const assert = require('node:assert');

const ages = [0, 17, 18, 65, 120]; // échantillon choisi aux frontières
const estMajeur = (age) => age >= 18;

assert.deepStrictEqual(ages.map(estMajeur), [false, false, true, true, true]);
```

## Pièges courants

- Ne prendre que des cas moyens et oublier les extrêmes.
- Tirer au hasard sans noter la graine, ce qui rend l'échec impossible à rejouer.

## À retenir

- Un échantillon ne prouve pas tout.
- Choisir les valeurs aux frontières.
