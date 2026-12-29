---
mot: ARIA
titre: ARIA (WAI-ARIA)
niveau: 3
voir_aussi: []
docs:
- titre: Documentation ARIA (WAI-ARIA)
  url: https://developer.mozilla.org/fr/docs/Web/Accessibility/ARIA
defis:
- affirmation: Un élément HTML natif est préférable quand il existe.
  reponse: vrai
  explication: ARIA change ce qui est annoncé mais pas le comportement de l'élément.
  phrase: ARIA change ce qui est annoncé mais pas le comportement de l'élément.
- affirmation: Un rôle ARIA rend à lui seul un élément utilisable au clavier.
  reponse: faux
  explication: Il faut le coder ou prendre un élément natif.
  phrase: 'Croire qu''un rôle ajoute le comportement clavier : il faut le coder ou prendre un élément natif.'
---

## Définition

ARIA est **un ensemble d'attributs qui décrivent rôles et états aux technologies d'assistance**. Il comble ce que le HTML seul n'exprime pas.

## Analogie

Des étiquettes en braille ajoutées sur des boutons, elles disent leur rôle sans changer leur fonctionnement.

## En pratique

```html
<button aria-label="Fermer">×</button> <!-- nom lu à voix haute -->
<button aria-expanded="false" aria-controls="menu">Menu</button>
<ul id="menu" hidden></ul>
```

## Pièges courants

- Croire qu'un rôle ajoute le comportement clavier : il faut le coder ou prendre un élément natif.
- Ajouter des rôles sur des éléments natifs : un button est déjà annoncé comme bouton.

## À retenir

- ARIA change ce qui est annoncé mais pas le comportement de l'élément.
- Le clavier reste à gérer par le développeur.
