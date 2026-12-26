---
mot: NODE
titre: Nœud
niveau: 1
voir_aussi: [ELEMENT, TREE]
docs:
  - titre: MDN – Node
    url: https://developer.mozilla.org/en-US/docs/Web/API/Node
defis:
  - affirmation: "Un texte placé dans une balise est un nœud du DOM."
    reponse: vrai
    explication: "Le DOM range aussi le texte, les commentaires et les éléments comme des nœuds."
    phrase: "Penser que seul un élément est un nœud : le texte et les commentaires en sont aussi."
  - affirmation: "Tous les nœuds du DOM sont des balises HTML."
    reponse: faux
    explication: "Les nœuds de texte et les commentaires n'ont pas de balise."
    phrase: "Croire que tout nœud est une balise : un texte ou un commentaire est aussi un nœud, sans balise."
---

## Définition

Un **nœud** (node) est une entrée générique de l'arbre **DOM** : un élément, un texte, un commentaire ou le document lui-même. Chaque élément HTML est donc un type particulier de nœud.

## Analogie

Les personnes d'un organigramme : cadres, employés et stagiaires sont tous des « membres », mais chacun a son rôle.

## En pratique

```javascript
const titre = document.querySelector("h1");
console.log(titre.nodeType); // 1 : un élément
```

## Pièges courants

- Penser que seul un élément est un nœud : le texte et les commentaires en sont aussi.
- Croire que tout nœud est une balise : un texte ou un commentaire est aussi un nœud, sans balise.

## À retenir

- Nœud = terme générique de l'arbre DOM.
- Un élément est un nœud, mais tous les nœuds ne sont pas des éléments.
