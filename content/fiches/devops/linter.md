---
mot: LINTER
titre: "Linter"
niveau: 1
voir_aussi: [NODE, PLUGIN, TARGET]
docs:
  - titre: "eslint.org – Linter"
    url: https://eslint.org/docs/latest/use/core-concepts/
defis:
  - affirmation: "Les règles d'un linter se versionnent avec le projet."
    reponse: vrai
    explication: "Ses règles sont écrites dans le dépôt."
    phrase: "Outil d'analyse."
  - affirmation: "Un linter trouve tous les bugs d'un programme."
    reponse: faux
    explication: "Chacun sa configuration locale donne des résultats différents."
    phrase: "Un linter n'exécute pas le programme : il ne trouve pas tous les bugs."
---

## Définition

Un **linter** est l'outil qui fait le lint. Ses règles sont écrites dans le dépôt.

## Analogie

Un relecteur qui applique toujours la même grille.

## En pratique

```javascript
// eslint.config.js
export default [{ rules: { eqeqeq: "error" } }];
```

## Pièges courants

- Un linter n'exécute pas le programme : il ne trouve pas tous les bugs.
- Chacun sa configuration locale donne des résultats différents.

## À retenir

- Outil d'analyse.
- Règles partagées dans le dépôt.
