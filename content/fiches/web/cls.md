---
mot: "CLS"
titre: "Cumulative Layout Shift"
niveau: 3
voir_aussi: [FCP, FONTSWAP]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/CLS
defis:
  - reponse: vrai
    affirmation: "Donner `width` et `height` à une image réserve sa place avant le chargement."
    explication: "Le navigateur calcule l'espace avant d'avoir le fichier."
    phrase: "Donner `width` et `height` à une image réserve sa place avant le chargement."
  - reponse: faux
    affirmation: "Une image sans dimensions réserve toujours sa place."
    explication: "Le score CLS reste bon en dessous de 0,1 selon Google."
    phrase: "Le score CLS reste bon en dessous de 0,1 selon Google."
---

## Définition

Le **Cumulative Layout Shift** mesure les décalages visibles d'éléments pendant la vie de la page : un texte poussé par une image qui arrive compte. Plus le score est bas, mieux c'est.

## Analogie

Une table dont les assiettes glissent à chaque nouveau plat servi.

## En pratique

```html
<img src="photo.jpg" width="800" height="600" alt="Montagne">
<p>Ce paragraphe ne bouge pas quand la photo arrive.</p>
```

## Pièges courants

- Une image sans dimensions ne réserve aucune place et fait sauter le texte.
- Animer `top` ou `left` décale la mise en page, alors que `transform` ne le fait pas.

## À retenir

- Donner `width` et `height` à une image réserve sa place avant le chargement.
- Le score CLS reste bon en dessous de 0,1 selon Google.
