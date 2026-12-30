---
mot: LISTENER
titre: LISTENER
niveau: 1
voir_aussi: [FORM, ARROW]
docs:
  - titre: "MDN – EventTarget.addEventListener()"
    url: https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
defis:
  - affirmation: "Un listener se retire avec removeEventListener, en lui passant la même fonction."
    reponse: vrai
    explication: "Une fonction anonyme ne peut pas être retirée : il faut garder une référence."
    phrase: "addEventListener ajoute ; removeEventListener retire (même fonction requise)."
  - affirmation: "Un listener disparaît tout seul après son premier appel, par défaut."
    reponse: faux
    explication: "Il reste actif jusqu'à ce qu'on le retire ou que l'élément disparaisse."
    phrase: "Oublier de retirer un listener : il reste actif tant que l'élément existe."
---

## Définition

Un **listener** (écouteur) est une fonction attachée à un élément, qui s'exécute quand un événement se produit, comme un clic ou une saisie. Il se pose avec addEventListener.

## Analogie

Comme une sonnette : elle ne fait rien tant que personne n'appuie, puis elle réagit à chaque pression.

## En pratique

```javascript
const bouton = document.querySelector('button');
bouton.addEventListener('click', () => {
  console.log('Cliqué !');
});
```

## Pièges courants

- Oublier de retirer un listener : il reste actif tant que l'élément existe.
- Écrire addEventListener('click', f()) au lieu de passer f : f s'exécute tout de suite.

## À retenir

- addEventListener ajoute ; removeEventListener retire (même fonction requise).
- Un listener réagit à un événement sur un élément.
