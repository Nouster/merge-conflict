---
mot: TENSOR
titre: "Tenseur (tensor)"
niveau: 1
voir_aussi: [MATRIX, VECTOR, SVD]
docs:
  - titre: "PyTorch – torch.Tensor"
    url: https://docs.pytorch.org/docs/stable/tensors.html
defis:
  - affirmation: "`ndim` donne le nombre total de cases."
    reponse: faux
    explication: "Il compte les axes."
    phrase: "Confondre nombre de dimensions et taille : `ndim` compte les axes, `shape` donne leur longueur."
  - affirmation: "Une matrice est un tenseur à deux dimensions."
    reponse: vrai
    explication: "C'est un cas particulier."
    phrase: "Tableau à N dimensions."
---

## Définition

Un **tensor** (tenseur) est un **tableau de nombres à un nombre quelconque de dimensions**. Vecteurs et matrices en sont les cas à une et deux dimensions.

## Analogie

Une case, une rangée, une étagère, puis toute une armoire : on ajoute des directions.

## En pratique

```python
import numpy as np

image = np.zeros((28, 28, 3))       # hauteur, largeur, couleurs
lot = np.zeros((32, 28, 28, 3))     # 32 images : 4 dimensions
print(image.ndim, lot.ndim)         # 3 4
```

## Pièges courants

- Confondre nombre de dimensions et taille : `ndim` compte les axes, `shape` donne leur longueur.
- Ignorer l'ordre des axes : PyTorch met souvent les canaux avant la hauteur.

## À retenir

- Tableau à N dimensions.
- Toujours vérifier `shape`.
