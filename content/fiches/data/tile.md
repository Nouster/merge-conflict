---
mot: TILE
titre: "tile (répéter un motif)"
niveau: 3
voir_aussi: [REPEAT, BROADCAST, RESHAPE]
docs:
  - titre: "NumPy – tile"
    url: https://numpy.org/doc/stable/reference/generated/numpy.tile.html
  - titre: "PyTorch – tile"
    url: https://pytorch.org/docs/stable/generated/torch.tile.html
defis:
  - affirmation: "La fonction tile répète le tableau entier comme un motif."
    reponse: vrai
    explication: "La suite recommence au début."
    phrase: "La fonction `tile` **répète un tableau entier comme un carreau de carrelage**."
  - affirmation: "np.tile et np.repeat donnent le même ordre d'éléments."
    reponse: faux
    explication: "repeat duplique chaque élément."
    phrase: "Confondre avec `repeat` : `np.repeat([1, 2], 2)` donne `1, 1, 2, 2`, alors que `np.tile` donne `1, 2, 1, 2`."
---

## Définition

La fonction `tile` **répète un tableau entier comme un carreau de carrelage**. Elle sert à étendre un masque ou un motif à la taille d'un lot, au prix d'une vraie copie.

## Analogie

Poser le même carreau côte à côte jusqu'à couvrir le sol.

## En pratique

```python
import numpy as np

motif = np.array([1, 2])
print(np.tile(motif, 3))    # [1 2 1 2 1 2]
print(np.repeat(motif, 3))  # [1 1 1 2 2 2]
```

## Pièges courants

- Confondre avec `repeat` : `np.repeat([1, 2], 2)` donne `1, 1, 2, 2`, alors que `np.tile` donne `1, 2, 1, 2`.
- Copier un grand tableau pour une simple opération : la diffusion (broadcasting) l'évite souvent.

## À retenir

- Motif entier répété.
- Copie réelle en mémoire.
