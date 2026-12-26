---
mot: DISPLAY
titre: Display
niveau: 1
voir_aussi: [POSITION, GRID]
docs:
  - titre: MDN – Niveaux de bloc en CSS
    url: https://developer.mozilla.org/en-US/docs/Glossary/Block/CSS
defis:
  - affirmation: "display: none retire l'élément de la mise en page, sans lui réserver d'espace."
    reponse: vrai
    explication: "Contrairement à visibility: hidden, l'élément ne prend plus de place."
    phrase: "Confondre display: none et visibility: hidden : le premier retire l'élément, le second le masque en gardant sa place."
  - affirmation: "display: block et display: inline produisent exactement le même comportement de flux."
    reponse: faux
    explication: "Un bloc prend toute la largeur et saute une ligne ; un élément en ligne reste dans le texte."
    phrase: "Croire que block et inline se comportent pareil : le bloc prend une ligne entière, l'inline reste dans le texte."
---

## Définition

La propriété **display** décide si une boîte est un **bloc** (elle prend une ligne entière), un élément **en ligne** (elle reste dans le texte) ou invisible avec **none**, qui la retire de la mise en page.

## Analogie

Un colis sur une étagère : soit il occupe toute la largeur, soit il tient à côté d'autres objets, soit on le range hors de la vue.

## En pratique

```text
span { display: block; }
# Le span occupe toute la largeur, comme un div
```

## Pièges courants

- Confondre display: none et visibility: hidden : le premier retire l'élément, le second le masque en gardant sa place.
- Croire que block et inline se comportent pareil : le bloc prend une ligne entière, l'inline reste dans le texte.

## À retenir

- display: none retire l'élément de la mise en page.
- block prend une ligne entière, inline reste dans le texte.
