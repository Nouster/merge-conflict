---
mot: VARIANCE
titre: "Variance"
niveau: 1
voir_aussi: [UNDERFIT, OVERFIT, TSS]
docs:
  - titre: "NumPy – var"
    url: https://numpy.org/doc/stable/reference/generated/numpy.var.html
defis:
  - affirmation: "La variance et l'écart-type sont identiques."
    reponse: faux
    explication: "L'un est le carré de l'autre."
    phrase: "Confondre variance et écart-type : l'écart-type est la racine carrée, dans l'unité des données."
  - affirmation: "La variance mesure la dispersion autour de la moyenne."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "Variance = dispersion."
---

## Définition

La **variance** mesure **à quel point des valeurs s'écartent de leur moyenne**. Pour un modèle, une forte variance signifie que ses prédictions changent beaucoup quand les données d'entraînement changent.

## Analogie

Deux archers de même moyenne : l'un groupe ses flèches, l'autre les disperse.

## En pratique

```python
import numpy as np

calme = np.array([9, 10, 11])
agite = np.array([0, 10, 20])
print(calme.mean(), agite.mean())   # même moyenne
print(np.var(calme), np.var(agite)) # dispersions très différentes
```

## Pièges courants

- Confondre variance et écart-type : l'écart-type est la racine carrée, dans l'unité des données.
- Croire qu'une faible variance suffit : un modèle stable peut se tromper toujours de la même façon (biais).

## À retenir

- Variance = dispersion.
- Forte variance d'un modèle : risque de surapprentissage.
