---
mot: EYE
titre: "eye (matrice identité)"
niveau: 3
voir_aussi: [SHAPE, SOFTPLUS]
docs:
  - titre: "NumPy – eye"
    url: https://numpy.org/doc/stable/reference/generated/numpy.eye.html
defis:
  - affirmation: "`np.eye` crée une matrice avec des 1 sur une diagonale et des 0 ailleurs."
    reponse: vrai
    explication: "Sans décalage, c'est l'identité."
    phrase: "`eye` construit **une matrice de 0 avec des 1 sur une diagonale, l'identité par défaut**."
  - affirmation: "L'opérateur `*` de NumPy calcule un produit matriciel."
    reponse: faux
    explication: "Il multiplie élément par élément."
    phrase: "Multiplier avec `*` en attendant un produit matriciel : utiliser `@`."
---

## Définition

`eye` construit **une matrice de 0 avec des 1 sur une diagonale, l'identité par défaut**. Elle sert aussi à encoder des classes en one-hot.

## Analogie

Un plan de salle en escalier : une seule place marquée par rangée.

## En pratique

```python
import numpy as np

classes = np.array([2, 0, 1])
onehot = np.eye(3)[classes]   # une ligne de l'identité par classe
print(onehot)

A = np.arange(9.0).reshape(3, 3)
print(np.allclose(A @ np.eye(3), A))  # True : élément neutre
```

## Pièges courants

- Multiplier avec `*` en attendant un produit matriciel : utiliser `@`.
- Créer une identité géante dense : préférer une matrice creuse.

## À retenir

- Diagonale de 1.
- `k` décale la diagonale.
