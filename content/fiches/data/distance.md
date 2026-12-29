---
mot: DISTANCE
titre: "Distance"
niveau: 1
voir_aussi: [EUCLIDEAN, MANHATTAN, MINKOWSKI]
docs:
  - titre: "scipy – Distance computations"
    url: https://docs.scipy.org/doc/scipy/reference/spatial.distance.html
defis:
  - affirmation: "La mise à l'échelle n'a aucun effet sur les distances entre points."
    reponse: faux
    explication: "La variable la plus grande domine."
    phrase: "Comparer des variables d'échelles différentes telles quelles : les mettre à l'échelle d'abord."
  - affirmation: "Changer de mesure de distance peut changer le plus proche voisin."
    reponse: vrai
    explication: "Chaque mesure pondère les écarts autrement."
    phrase: "Croire qu'une seule mesure convient : essayer celle qui correspond au type de données."
---

## Définition

Une **distance** mesure **à quel point deux exemples diffèrent**. Beaucoup de modèles en déduisent qui ressemble à qui : le choix de la mesure change donc leurs réponses.

## Analogie

Entre deux adresses, à vol d'oiseau ou en suivant les rues : deux chiffres différents.

## En pratique

```python
import numpy as np

a, b = np.array([0, 0]), np.array([3, 4])
print(np.linalg.norm(a - b))  # à vol d'oiseau : 5.0
print(np.abs(a - b).sum())    # par les rues : 7
```

## Pièges courants

- Comparer des variables d'échelles différentes telles quelles : les mettre à l'échelle d'abord.
- Croire qu'une seule mesure convient : essayer celle qui correspond au type de données.

## À retenir

- Petite distance = exemples semblables.
- L'échelle des variables change tout.
