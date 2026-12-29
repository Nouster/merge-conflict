---
mot: VECTOR
titre: "Vecteur (vector)"
niveau: 1
voir_aussi: [MATRIX, TENSOR, EUCLIDEAN]
docs:
  - titre: "NumPy – ndarray"
    url: https://numpy.org/doc/stable/reference/generated/numpy.ndarray.html
defis:
  - affirmation: "L'ordre des nombres peut changer d'un exemple à l'autre."
    reponse: faux
    explication: "Chaque position a un sens fixe."
    phrase: "Mélanger l'ordre des variables d'un exemple à l'autre : chaque position doit toujours désigner la même chose."
  - affirmation: "Un exemple peut se représenter par un vecteur."
    reponse: vrai
    explication: "C'est une ligne de `X`."
    phrase: "Un exemple = un vecteur."
---

## Définition

Un **vector** (vecteur) est une **liste ordonnée de nombres qui décrit un exemple**. Chaque position a un sens fixe, ce qui permet de comparer deux exemples par le calcul.

## Analogie

Une fiche de joueur : taille, poids, âge, toujours dans le même ordre.

## En pratique

```python
import numpy as np

alice = np.array([1.65, 60, 28])   # taille, poids, âge
bob = np.array([1.80, 82, 35])     # même ordre
print(bob - alice)                 # écart variable par variable
```

## Pièges courants

- Mélanger l'ordre des variables d'un exemple à l'autre : chaque position doit toujours désigner la même chose.
- Comparer des vecteurs aux unités très différentes : mettre les variables à la même échelle d'abord.

## À retenir

- Un exemple = un vecteur.
- L'ordre des positions compte.
