---
mot: ELEMENT
titre: Élément DOM
niveau: 1
voir_aussi: [NODE, TREE]
docs:
  - titre: MDN – Element
    url: https://developer.mozilla.org/en-US/docs/Web/API/Element
defis:
  - affirmation: "Un objet Element créé avec createElement n'apparaît dans la page qu'une fois ajouté au DOM."
    reponse: vrai
    explication: "Il existe en mémoire tant qu'il n'est pas inséré dans l'arbre du document."
    phrase: "Croire que createElement affiche la balise : elle n'apparaît qu'une fois ajoutée au DOM."
  - affirmation: "createElement affiche immédiatement une balise à l'écran, sans autre étape."
    reponse: faux
    explication: "L'objet est créé en mémoire ; il faut l'insérer dans le DOM pour le voir."
    phrase: "Confondre Element et balise écrite dans le HTML : l'objet est la version manipulable par le code."
---

## Définition

Un **Element** est l'objet JavaScript qui représente une **balise** du document, avec ses attributs et ses enfants. On le crée par exemple avec document.createElement, puis on l'insère dans le **DOM** pour qu'il s'affiche.

## Analogie

Un meuble monté à l'atelier : il existe, mais il n'est dans la pièce qu'une fois posé.

## En pratique

```javascript
const p = document.createElement("p");
p.textContent = "Bonjour";
document.body.append(p);
```

## Pièges courants

- Croire que createElement affiche la balise : elle n'apparaît qu'une fois ajoutée au DOM.
- Confondre Element et balise écrite dans le HTML : l'objet est la version manipulable par le code.

## À retenir

- Element = objet JavaScript qui représente une balise.
- Insérer dans le DOM pour l'afficher.
