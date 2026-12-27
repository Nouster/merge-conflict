---
mot: ACTION
titre: Action Redux
niveau: 2
voir_aussi: [CREATE, BULK]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Object
defis:
  - reponse: vrai
    affirmation: "Dans Redux, une action est un objet avec une propriété type."
    explication: "C'est la forme minimale d'une action."
    phrase: "Dans Redux, une action est un objet avec une propriété type."
  - reponse: faux
    affirmation: "Dans Redux, une action modifie directement l'état du store."
    explication: "Seul un reducer calcule le nouvel état."
    phrase: "Une action ne doit pas contenir de fonction ; elle reste sérialisable."
---

## Définition

Dans Redux, une **action** est un objet JavaScript qui décrit ce qui s'est passé, avec une propriété type obligatoire. Le store la reçoit, puis un reducer calcule le nouvel état.

## Analogie

C'est un bon de commande : il dit ce qu'on veut faire, pas comment le faire.

## En pratique

```javascript
const action = {
  type: 'todo/ajouter',
  payload: 'Ecrire la documentation'
};
```

## Pièges courants

- Une action ne doit pas contenir de fonction ; elle reste sérialisable.
- Une action décrit un événement, elle ne modifie pas l'état elle-même.

## À retenir

- Dans Redux, une action est un objet avec une propriété type.
- Seul un reducer calcule le nouvel état à partir d'une action.
