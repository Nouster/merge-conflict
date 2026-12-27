---
mot: "REFLOW"
titre: "Reflow"
niveau: 3
voir_aussi: [REPAINT, JANK]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Reflow
defis:
  - reponse: vrai
    affirmation: "Lire `offsetHeight` après une écriture force un recalcul immédiat."
    explication: "Le navigateur doit connaître la taille réelle avant de répondre."
    phrase: "Lire `offsetHeight` après une écriture force un recalcul immédiat."
  - reponse: faux
    affirmation: "Lire une propriété de taille n'a jamais de coût pour le navigateur."
    explication: "Regrouper les lectures puis les écritures limite les reflows."
    phrase: "Regrouper les lectures puis les écritures limite les reflows."
---

## Définition

Le **reflow** est le recalcul de la géométrie des éléments : taille et position. Il est déclenché par une modification de mise en page, ou par une lecture forcée après une écriture.

## Analogie

Comme déplacer un meuble : toute la pièce doit être réorganisée autour.

## En pratique

```javascript
box.style.width = '200px';
const h = box.offsetHeight;
box.style.height = h + 'px';
```

## Pièges courants

- Lire puis écrire en boucle force un reflow à chaque tour.
- Changer `top` ou `left` déclenche souvent un reflow, alors que `transform` l'évite.

## À retenir

- Lire `offsetHeight` après une écriture force un recalcul immédiat.
- Regrouper les lectures puis les écritures limite les reflows.
