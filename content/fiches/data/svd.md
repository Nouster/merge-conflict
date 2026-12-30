---
mot: SVD
titre: "Décomposition en valeurs singulières (SVD)"
niveau: 1
voir_aussi: [MATRIX, VECTOR, LLE]
docs:
  - titre: "NumPy – linalg.svd"
    url: https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html
defis:
  - affirmation: "La SVD ne s'applique qu'aux matrices carrées."
    reponse: faux
    explication: "Toute matrice convient."
    phrase: "Croire qu'elle exige une matrice carrée : toute matrice en a une."
  - affirmation: "Dans une SVD, les grandes valeurs singulières portent l'essentiel."
    reponse: vrai
    explication: "C'est ce qui permet de réduire les dimensions."
    phrase: "Les grandes valeurs portent l'essentiel."
---

## Définition

La **SVD** **découpe une matrice en trois facteurs, U, Σ et V transposée**. Garder les plus grandes valeurs de Σ résume les données avec peu de dimensions.

## Analogie

Résumer une musique par ses instruments principaux, en oubliant les murmures.

## En pratique

```python
import numpy as np

A = np.array([[1, 2], [2, 4], [3, 6]])
U, s, Vt = np.linalg.svd(A, full_matrices=False)
print(s.round(2))   # une seule valeur non nulle : une dimension suffit
```

## Pièges courants

- Croire qu'elle exige une matrice carrée : toute matrice en a une.
- L'appliquer sans centrer pour faire une ACP : retirer d'abord la moyenne de chaque colonne.

## À retenir

- A = U Σ Vᵀ.
- Les grandes valeurs portent l'essentiel.
