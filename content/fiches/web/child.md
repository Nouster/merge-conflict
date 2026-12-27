---
mot: CHILD
titre: CHILD
niveau: 1
voir_aussi: [DIRECTORY, SUBDOMAIN]
docs:
  - titre: MDN – Node.childNodes
    url: https://developer.mozilla.org/en-US/docs/Web/API/Node/childNodes
defis:
  - affirmation: "Un nœud a un seul parent dans le DOM."
    reponse: vrai
    explication: "Un enfant est rattaché à un seul parent, même s'il est affiché au milieu d'autres nœuds."
    phrase: "Un nœud a un seul parent dans le DOM."
  - affirmation: "children compte aussi les nœuds de texte."
    reponse: faux
    explication: "C'est childNodes qui les compte ; children ne retient que les éléments."
    phrase: "Confondre children et childNodes : le second compte aussi les espaces de texte."
---

## Définition

Un **enfant** (child) est un nœud contenu directement dans un autre nœud du DOM. `parent.children` ne renvoie que les éléments enfants ; `parent.childNodes` inclut aussi le texte et les commentaires.

## Analogie

Les tiroirs d'une commode : chaque tiroir est dans le meuble, sans être le meuble.

## En pratique

```javascript
const liste = document.querySelector("ul");
console.log(liste.children.length); // nombre de <li>
```

## Pièges courants

- Confondre children et childNodes : le second compte aussi les espaces de texte.
- Croire qu'un enfant appartient à deux parents : dans le DOM, un nœud n'a qu'un seul parent.

## À retenir

- children ne liste que les éléments, childNodes tous les nœuds.
- Un nœud a un seul parent dans le DOM.
