---
mot: SHAPE
titre: "shape (forme d'un tableau)"
niveau: 3
voir_aussi: [SERIES, EYE]
docs:
  - titre: "NumPy – ndarray.shape"
    url: https://numpy.org/doc/stable/reference/generated/numpy.ndarray.shape.html
defis:
  - affirmation: "`shape` donne la taille de chaque axe d'un tableau."
    reponse: vrai
    explication: "Un tuple, un entier par axe."
    phrase: "`shape` est **le tuple des tailles de chaque axe d'un tableau**."
  - affirmation: "Soustraire un tableau `(n, 1)` d'un tableau `(n,)` reste un calcul élément par élément."
    reponse: faux
    explication: "Le broadcasting produit une matrice."
    phrase: "Soustraire `(n,)` et `(n, 1)` en croyant rester élément par élément : aplatir avec `ravel()` avant le calcul."
---

## Définition

`shape` est **le tuple des tailles de chaque axe d'un tableau**. scikit-learn attend en général `X` en `(n_lignes, n_colonnes)` et `y` en `(n_lignes,)`.

## Analogie

Les dimensions notées sur un carton : avant d'empiler, on vérifie qu'elles s'accordent.

## En pratique

```python
import numpy as np

y = np.arange(3.0)          # shape (3,)
p = y.reshape(-1, 1)        # shape (3, 1)

print((y - p).shape)        # (3, 3) : broadcasting silencieux
print((y - p.ravel()).shape)  # (3,) : ce qu'on voulait
```

## Pièges courants

- Soustraire `(n,)` et `(n, 1)` en croyant rester élément par élément : aplatir avec `ravel()` avant le calcul.
- Passer un vecteur 1D comme `X` à `fit` : le mettre en colonne avec `reshape(-1, 1)`.

## À retenir

- Un entier par axe.
- Vérifier les formes avant de soupçonner le modèle.
