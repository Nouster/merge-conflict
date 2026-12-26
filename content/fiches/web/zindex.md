---
mot: ZINDEX
titre: Ordre d'empilement
niveau: 1
voir_aussi: [POSITION, DISPLAY]
docs:
  - titre: MDN – Contexte d'empilement
    url: https://developer.mozilla.org/en-US/docs/Glossary/Stacking_context
defis:
  - affirmation: "La propriété z-index n'a d'effet que sur les éléments positionnés ou dans une mise en page flex ou grid."
    reponse: vrai
    explication: "Pour un élément en position static hors flex et grid, z-index est ignoré."
    phrase: "Croire que z-index agit sur n'importe quel élément : il faut un élément positionné, ou un enfant de flex ou grid."
  - affirmation: "Une valeur de z-index plus grande place toujours un élément derrière les autres."
    reponse: faux
    explication: "Plus la valeur est grande, plus l'élément se place devant."
    phrase: "Penser qu'une grande valeur de z-index met derrière : elle place l'élément devant les autres."
---

## Définition

La propriété **z-index** règle l'**ordre de superposition** sur l'axe de profondeur : un nombre plus grand place l'élément **devant**. Elle agit sur les éléments positionnés, et sur les enfants de flex ou grid.

## Analogie

Une pile de cartes : celle qui a le numéro le plus élevé se trouve au-dessus des autres.

## En pratique

```text
.modale { position: relative; z-index: 10; }
# La modale passe devant les éléments de z-index inférieur
```

## Pièges courants

- Croire que z-index agit sur n'importe quel élément : il faut un élément positionné, ou un enfant de flex ou grid.
- Penser qu'une grande valeur de z-index met derrière : elle place l'élément devant les autres.

## À retenir

- z-index plus grand = au-dessus.
- Sans position, z-index est ignoré (sauf enfants de flex ou grid).
