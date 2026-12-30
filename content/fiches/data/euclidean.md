---
mot: EUCLIDEAN
titre: "Distance euclidienne (euclidean)"
niveau: 1
voir_aussi: [KNN, VECTOR, SILHOUETTE]
docs:
  - titre: "scikit-learn – euclidean_distances"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.euclidean_distances.html
defis:
  - affirmation: "L'unité des variables ne change rien à cette distance."
    reponse: faux
    explication: "Il faut standardiser."
    phrase: "Mélanger des unités sans mise à l'échelle : standardiser les variables avant de mesurer."
  - affirmation: "La distance euclidienne dépend de l'échelle des variables."
    reponse: vrai
    explication: "Une grande unité domine."
    phrase: "Sensible à l'échelle."
---

## Définition

La distance **euclidean** (euclidienne) est la **longueur du segment droit entre deux points**. On l'obtient avec Pythagore, sur autant de dimensions qu'on veut.

## Analogie

Le trajet d'un oiseau, pas celui d'un taxi qui suit les rues.

## En pratique

```python
import numpy as np

a = np.array([0, 0])
b = np.array([3, 4])
print(np.linalg.norm(a - b))   # 5.0, la ligne droite
```

## Pièges courants

- Mélanger des unités sans mise à l'échelle : standardiser les variables avant de mesurer.
- L'utiliser telle quelle en très grande dimension : les distances finissent par se ressembler.

## À retenir

- La ligne droite entre deux points.
- Sensible à l'échelle.
