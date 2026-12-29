---
mot: SQUEEZE
titre: Squeeze (retrait des axes de taille 1)
niveau: 3
voir_aussi: [FLATTEN, NDIM, SHAPE]
docs:
  - titre: NumPy – numpy.squeeze
    url: https://numpy.org/doc/stable/reference/generated/numpy.squeeze.html
defis:
  - affirmation: "`squeeze` ne change pas le nombre total de valeurs."
    reponse: vrai
    explication: "Seuls des axes de taille 1 disparaissent."
    phrase: "Seuls les axes de taille 1 disparaissent, les valeurs restent."
  - affirmation: "Sans argument, `squeeze` préserve toujours la dimension du batch."
    reponse: faux
    explication: "Un batch de taille 1 disparaît."
    phrase: "Appeler `squeeze()` sans axe : un batch d'un élément disparaît, nommer l'axe visé."
---

## Définition

`squeeze` **supprime les dimensions de taille 1** d'un tableau ou d'un tenseur. On l'emploie souvent pour aligner une sortie `(n, 1)` sur des cibles `(n,)`.

## Analogie

Retirer les boîtes vides emboîtées autour d'un colis.

## En pratique

```python
import numpy as np

sortie = np.zeros((64, 1))
cible = np.zeros(64)
print((sortie - cible).shape)              # (64, 64) : piège
print((sortie.squeeze(-1) - cible).shape)  # (64,)

print(np.zeros((1, 3, 1)).squeeze().shape)  # (3,)
```

## Pièges courants

- Appeler `squeeze()` sans axe : un batch d'un élément disparaît, nommer l'axe visé.
- Soustraire `(n,)` à `(n, 1)` : la diffusion crée une matrice en silence, aligner les formes.

## À retenir

- Seuls les axes de taille 1 disparaissent, les valeurs restent.
- Toujours préciser l'axe en production.
