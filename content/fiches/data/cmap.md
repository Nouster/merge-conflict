---
mot: CMAP
titre: Cmap (colormap)
niveau: 2
voir_aussi: [PALETTE, HEAT, HEXBIN]
docs:
  - titre: Matplotlib – Choosing Colormaps
    url: https://matplotlib.org/stable/users/explain/colors/colormaps.html
defis:
  - affirmation: "Des valeurs autour d'un zéro central appellent une cmap divergente."
    reponse: vrai
    explication: "Deux teintes séparent les deux côtés."
    phrase: "Utiliser un dégradé simple autour de zéro : prendre une cmap divergente comme `coolwarm`, centrée sur zéro."
  - affirmation: "L'argument `cmap` impose une teinte unique à tous les points."
    reponse: faux
    explication: "C'est le rôle de `color`."
    phrase: "L'argument `cmap` la choisit, alors que `color` impose une teinte unique."
---

## Définition

Une cmap est **la règle qui convertit un nombre en couleur**. L'argument `cmap` la choisit, alors que `color` impose une teinte unique.

## Analogie

La légende d'une carte météo : chaque température a sa nuance.

## En pratique

```python
import numpy as np
import matplotlib.pyplot as plt

m = np.arange(100).reshape(10, 10)
plt.imshow(m, cmap="viridis")  # valeur -> couleur
plt.colorbar()
plt.show()
```

## Pièges courants

- Prendre un arc-en-ciel pour des valeurs ordonnées : il invente des frontières, préférer `viridis`.
- Utiliser un dégradé simple autour de zéro : prendre une cmap divergente comme `coolwarm`, centrée sur zéro.

## À retenir

- Nombre vers couleur.
- Séquentielle ou divergente selon les données.
