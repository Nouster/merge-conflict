---
mot: "REPAINT"
titre: "Repaint"
niveau: 3
voir_aussi: [REFLOW, JANK]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Repaint
defis:
  - reponse: vrai
    affirmation: "Changer la couleur déclenche un repaint sans reflow."
    explication: "Seule l'apparence change, pas la géométrie."
    phrase: "Changer la couleur déclenche un repaint sans reflow."
  - reponse: faux
    affirmation: "Changer la couleur déclenche toujours un reflow complet."
    explication: "Animer `transform` ou `opacity` évite souvent le repaint."
    phrase: "Animer `transform` ou `opacity` évite souvent le repaint."
---

## Définition

Le **repaint** est le redessin des pixels d'un élément, couleur ou ombre, sans recalculer sa taille ni sa position. Il arrive après la mise en page dans le rendu.

## Analogie

Comme repeindre un mur sans déplacer les meubles.

## En pratique

```javascript
// couleur : repaint seul
el.style.color = 'red';
// largeur : reflow puis repaint
el.style.width = '300px';
```

## Pièges courants

- Un repaint coûte moins qu'un reflow, mais reste coûteux sur une grande zone.
- Animer `transform` ou `opacity` évite souvent le repaint, mais pas toujours.

## À retenir

- Changer la couleur déclenche un repaint sans reflow.
- Animer `transform` ou `opacity` évite souvent le repaint.
