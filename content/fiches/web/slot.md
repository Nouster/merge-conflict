---
mot: SLOT
titre: slot (Web Components)
niveau: 2
voir_aussi: []
docs:
- titre: Documentation slot (Web Components)
  url: https://developer.mozilla.org/fr/docs/Web/HTML/Element/slot
defis:
- affirmation: Un slot laisse la page fournir une partie du contenu d'un composant.
  reponse: vrai
  explication: Le texte écrit dans la balise slot sert de contenu par défaut.
  phrase: Le texte écrit dans la balise slot sert de contenu par défaut.
- affirmation: Le contenu inséré dans un slot est copié dans le Shadow DOM.
  reponse: faux
  explication: Il reste dans la page et y est seulement affiché.
  phrase: 'Penser que le contenu inséré est copié dans le Shadow DOM : il reste dans la page et y est seulement affiché.'
---

## Définition

La balise slot est **un emplacement réservé dans le Shadow DOM** d'un composant. La page y place son propre contenu, ce qui rend le composant réutilisable.

## Analogie

Un cadre photo vendu vide, chacun y glisse sa propre image sans toucher au cadre.

## En pratique

```html
<template id="carte">
  <h2><slot name="titre">Sans titre</slot></h2> <!-- emplacement rempli par la page -->
  <slot></slot>
</template>
<ma-carte><span slot="titre">Recette</span>Des crêpes.</ma-carte>
```

## Pièges courants

- Penser que le contenu inséré est copié dans le Shadow DOM : il reste dans la page et y est seulement affiché.
- Oublier que le nom doit correspondre : un élément dont l'attribut vise un nom inconnu n'est pas affiché.

## À retenir

- Le texte écrit dans la balise slot sert de contenu par défaut.
- Le nom relie le contenu fourni à son emplacement.
