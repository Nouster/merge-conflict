---
mot: RESHAPE
titre: Reshape
niveau: 2
voir_aussi: [MELT, TENSOR, MATRIX]
docs:
  - titre: NumPy – reshape
    url: https://numpy.org/doc/stable/reference/generated/numpy.reshape.html
defis:
  - affirmation: "Le produit des dimensions doit égaler le nombre de valeurs."
    reponse: vrai
    explication: "Sinon une erreur est levée."
    phrase: "Demander une forme incompatible (6 valeurs en 4×2) : NumPy lève une erreur, vérifier le produit des dimensions."
  - affirmation: "`reshape` peut ajouter des valeurs pour remplir la nouvelle forme."
    reponse: faux
    explication: "Le nombre d'éléments reste fixe."
    phrase: "Le nombre total d'éléments ne change pas, contrairement à un filtrage ou à un redimensionnement avec remplissage."
---

## Définition

`reshape` **réorganise les mêmes valeurs dans de nouvelles dimensions**. Le nombre total d'éléments ne change pas, contrairement à un filtrage ou à un redimensionnement avec remplissage.

## Analogie

Ranger douze œufs en 2×6 ou en 3×4 : les œufs restent les mêmes.

## En pratique

```python
import numpy as np

v = np.arange(6)
print(v.reshape(2, 3))
X = v.reshape(-1, 1)  # -1 : NumPy calcule le nombre de lignes
print(X.shape)        # (6, 1)
```

## Pièges courants

- Demander une forme incompatible (6 valeurs en 4×2) : NumPy lève une erreur, vérifier le produit des dimensions.
- Le confondre avec la transposition : `reshape` relit les valeurs dans le même ordre, utiliser `.T` pour échanger les axes.

## À retenir

- Mêmes données, autre forme.
- Un seul `-1` autorisé.
