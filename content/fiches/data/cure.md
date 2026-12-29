---
mot: CURE
titre: "CURE"
niveau: 1
voir_aussi: [CLUSTER, CENTROID, KMEDOIDS]
docs:
  - titre: "Wikipedia – CURE algorithm"
    url: https://en.wikipedia.org/wiki/CURE_algorithm
defis:
  - affirmation: "CURE réduit chaque groupe à un unique centre."
    reponse: faux
    explication: "Il en garde plusieurs."
    phrase: "Résumer un groupe allongé par son seul centre : garder plusieurs représentants."
  - affirmation: "CURE représente un groupe par plusieurs points."
    reponse: vrai
    explication: "C'est son idée principale."
    phrase: "Plusieurs représentants par groupe."
---

## Définition

**CURE** est un clustering hiérarchique qui décrit chaque groupe par **plusieurs points représentatifs** au lieu d'un seul centre. Il suit ainsi des formes non rondes.

## Analogie

Dessiner un lac avec plusieurs piquets sur la rive plutôt qu'un seul au milieu.

## En pratique

```python
import numpy as np

groupe = np.array([[0, 0], [4, 0], [8, 0], [4, 1]])
centre = groupe.mean(axis=0)
bords = groupe[[0, 2]]                     # représentants
print(bords + 0.2 * (centre - bords))      # rapprochés du centre
```

## Pièges courants

- Résumer un groupe allongé par son seul centre : garder plusieurs représentants.
- Le chercher dans scikit-learn : utiliser une bibliothèque dédiée ou l'implémenter.

## À retenir

- Plusieurs représentants par groupe.
- Rapprochés du centre contre les valeurs extrêmes.
