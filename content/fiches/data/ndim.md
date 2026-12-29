---
mot: NDIM
titre: ndim (nombre de dimensions)
niveau: 3
voir_aussi: [SHAPE, SQUEEZE, FLATTEN]
docs:
  - titre: NumPy – ndarray.ndim
    url: https://numpy.org/doc/stable/reference/generated/numpy.ndarray.ndim.html
defis:
  - affirmation: "`ndim` est égal à la longueur de `shape`."
    reponse: vrai
    explication: "Une entrée de forme par dimension."
    phrase: "`ndim` vaut `len(shape)`."
  - affirmation: "Un tableau de forme (500,) a deux dimensions."
    reponse: faux
    explication: "Il n'en a qu'une."
    phrase: "Confondre `(500,)` et `(500, 1)` : le premier a une dimension, le second deux, remodeler avec `reshape(-1, 1)`."
---

## Définition

`ndim` donne **le nombre d'axes d'un tableau** : 1 pour un vecteur, 2 pour une matrice. À ne pas confondre avec `size`, le nombre total de valeurs.

## Analogie

Le nombre de coordonnées à donner pour désigner une case : une pour une file, deux pour un damier.

## En pratique

```python
import numpy as np

X = np.arange(500)
print(X.ndim, X.shape, X.size)   # 1 (500,) 500

if X.ndim == 1:
    X = X.reshape(-1, 1)         # scikit-learn veut un 2D
print(X.ndim, X.shape)           # 2 (500, 1)
```

## Pièges courants

- Confondre `(500,)` et `(500, 1)` : le premier a une dimension, le second deux, remodeler avec `reshape(-1, 1)`.
- Confondre `ndim` et `size` : `size` compte les valeurs, `ndim` les axes.

## À retenir

- `ndim` vaut `len(shape)`.
- Un contrôle de `ndim` en entrée évite des erreurs obscures en production.
