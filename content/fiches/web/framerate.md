---
mot: "FRAMERATE"
titre: "Frame rate"
niveau: 3
voir_aussi: [JANK, REFLOW]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/FPS
defis:
  - reponse: vrai
    affirmation: "À 60 fps, chaque image dispose d'environ 16,7 ms."
    explication: "1 000 ms divisées par 60 donnent 16,7 ms."
    phrase: "À 60 fps, chaque image dispose d'environ 16,7 ms."
  - reponse: faux
    affirmation: "À 60 fps, chaque image dispose d'environ 50 ms."
    explication: "Un fps moyen élevé peut cacher des images isolées trop longues."
    phrase: "Un fps moyen élevé peut cacher des images isolées trop longues."
---

## Définition

Le **frame rate** est le nombre d'images affichées par seconde, mesuré en fps. Pour rester fluide à 60 images par seconde, chaque image doit être prête en 16,7 ms.

## Analogie

Comme un flipbook : plus de pages par seconde, plus le mouvement paraît continu.

## En pratique

```text
Image 1 : 16,7 ms (60 fps)
Image 2 : 16,6 ms (60 fps)
Image 3 : 42,0 ms (24 fps)  <- saccade
```

## Pièges courants

- Une moyenne de fps élevée peut cacher quelques images très lentes.
- Un écran de 120 Hz ne rend pas une page fluide si le JS la ralentit.

## À retenir

- À 60 fps, chaque image dispose d'environ 16,7 ms.
- Un fps moyen élevé peut cacher des images isolées trop longues.
