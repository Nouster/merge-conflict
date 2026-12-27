---
mot: "FLUX"
titre: "Architecture Flux"
niveau: 2
voir_aussi: [FILTERING, SEQUENTIAL]
docs:
  - titre: Documentation officielle
    url: https://redux.js.org/
defis:
  - reponse: vrai
    affirmation: "Redux reprend l'idée de Flux avec un seul store global."
    explication: "Flux impose un sens unique : une action passe par le dispatcher avant le store."
    phrase: "Redux reprend l'idée de Flux avec un seul store global."
  - reponse: faux
    affirmation: "Dans Flux, les vues modifient directement le store sans passer par une action."
    explication: "Flux impose un sens unique : les vues ne modifient pas le store directement."
    phrase: "Ne pas confondre Flux et MVC : Flux impose un sens unique, MVC autorise des échanges dans plusieurs sens."
---

## Définition

**Flux** est une architecture front-end proposée par Facebook, où les données circulent dans un seul sens : une action part, passe par un dispatcher et met à jour un store. Elle a inspiré Redux.

## Analogie

C'est une chaîne de montage à sens unique : chaque pièce passe par les mêmes postes dans le même ordre.

## En pratique

```javascript
const action = { type: "ARTICLE_ADDED", payload: { id: 7 } };
console.log(action.type); // "ARTICLE_ADDED"
```

## Pièges courants

- Ne pas confondre Flux et MVC : Flux impose un sens unique, MVC autorise des échanges dans plusieurs sens.
- Un store n'est pas une base de données : il ne contient que l'état de l'interface.

## À retenir

- Dans Flux, les données circulent dans un seul sens.
- Redux reprend l'idée de Flux avec un seul store global.
