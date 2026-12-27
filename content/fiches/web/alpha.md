---
mot: ALPHA
titre: "Canal alpha (transparence)"
niveau: 2
voir_aussi: [BINARY, BOM]
docs:
  - titre: "MDN – Glossaire : Alpha"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Alpha
defis:
  - affirmation: "0 signifie transparent, 1 signifie opaque."
    reponse: vrai
    explication: "Les valeurs intermédiaires donnent une transparence partielle."
    phrase: "0 signifie transparent, 1 signifie opaque."
  - affirmation: "Le canal alpha d'une couleur s'applique aussi aux éléments enfants."
    reponse: faux
    explication: "Seul `opacity` sur l'élément agit sur les enfants."
    phrase: "Le canal alpha ne touche que la couleur, pas les éléments enfants."
---

## Définition

Le **canal alpha** est la quatrième composante d'une couleur : il règle son opacité, de `0` (transparent) à `1` (opaque). Il s'écrit dans `rgba()`, `hsla()` ou avec un `/` en CSS moderne.

## Analogie

Un calque de transparence posé sur une image : plus il est opaque, plus il cache ce qu'il y a dessous.

## En pratique

```text
rgba(0, 0, 0, 0.5)   -> noir à 50 %
rgb(0 0 0 / 50%)      -> même couleur
```

## Pièges courants

- Une valeur hors de 0 à 1 est ramenée aux bornes : `2` vaut `1`, opaque.
- L'opacité d'un élément parent s'applique à ses enfants, contrairement au canal alpha d'une couleur.

## À retenir

- Le canal alpha ne touche que la couleur, pas les éléments enfants.
- 0 signifie transparent, 1 signifie opaque.
