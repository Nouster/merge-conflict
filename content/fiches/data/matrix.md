---
mot: MATRIX
titre: "Matrice (matrix)"
niveau: 1
voir_aussi: [VECTOR, TENSOR, SVD]
docs:
  - titre: "NumPy – ndarray"
    url: https://numpy.org/doc/stable/reference/generated/numpy.ndarray.html
defis:
  - affirmation: "`fit` accepte une simple liste comme `X`."
    reponse: faux
    explication: "Il faut un tableau à 2 dimensions."
    phrase: "Passer une simple liste à `fit` : scikit-learn attend un tableau à 2 dimensions, `reshape(-1, 1)` crée la colonne."
  - affirmation: "Dans `X.shape`, le premier nombre compte les exemples."
    reponse: vrai
    explication: "La convention est (exemples, variables)."
    phrase: "Lignes = exemples, colonnes = variables."
---

## Définition

Une **matrix** (matrice) est un **tableau de nombres à deux dimensions**. En machine learning, chaque ligne est un exemple et chaque colonne une variable.

## Analogie

La feuille d'un tableur : des lignes, des colonnes, et un nombre dans chaque case.

## En pratique

```python
import numpy as np

X = np.array([[50, 2],
              [80, 3],
              [120, 5]])   # 3 exemples, 2 variables
print(X.shape)             # (3, 2)
```

## Pièges courants

- Passer une simple liste à `fit` : scikit-learn attend un tableau à 2 dimensions, `reshape(-1, 1)` crée la colonne.
- Inverser lignes et colonnes : vérifier `shape`, qui donne d'abord le nombre d'exemples.

## À retenir

- Lignes = exemples, colonnes = variables.
- `X.shape` avant tout débogage.
