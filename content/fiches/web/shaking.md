---
mot: "SHAKING"
titre: "Tree shaking"
niveau: 3
voir_aussi: [SPLITTING]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Tree_shaking
defis:
  - reponse: vrai
    affirmation: "Le tree shaking dépend des `import` et `export` statiques."
    explication: "Sans import statique, le bundler ne peut pas prouver qu'un code est inutile."
    phrase: "Le tree shaking dépend des `import` et `export` statiques."
  - reponse: faux
    affirmation: "Le tree shaking fonctionne en exécutant le code pour voir ce qui sert."
    explication: "Il se fait sans exécution : il repose sur l'analyse des imports."
    phrase: "Ce qui n'est jamais importé peut être retiré du bundle final."
---

## Définition

Le **tree shaking** retire du bundle le code exporté mais jamais importé, grâce aux `import` et `export` statiques. Le bundler sait ainsi ce qui est inutile sans exécuter le code.

## Analogie

Comme secouer un arbre pour faire tomber les feuilles mortes : ce qui n'est pas attaché disparaît.

## En pratique

```text
// lib.js
export function utile() { return 'ok'; }
export function inutile() { return 'jamais importé'; }
// main.js
import { utile } from './lib.js';
```

## Pièges courants

- Un import dynamique ou un effet de bord empêche parfois de retirer du code.
- Les modules CommonJS, moins statiques, se secouent moins bien que les modules ES.

## À retenir

- Le tree shaking dépend des `import` et `export` statiques.
- Ce qui n'est jamais importé peut être retiré du bundle final.
