---
mot: MINKOWSKI
titre: "Distance de Minkowski"
niveau: 1
voir_aussi: [EUCLIDEAN, MANHATTAN, KNN]
docs:
  - titre: "scipy – minkowski"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.minkowski.html
defis:
  - affirmation: "Avec p = 0,5, la formule de Minkowski donne encore une vraie distance."
    reponse: faux
    explication: "L'inégalité triangulaire n'est plus respectée."
    phrase: "Prendre p inférieur à 1 pour une vraie distance : garder p au moins égal à 1."
  - affirmation: "Avec p=2, la distance de Minkowski est la distance euclidienne."
    reponse: vrai
    explication: "C'est le cas particulier le plus courant."
    phrase: "p=1 Manhattan, p=2 euclidienne."
---

## Définition

La distance de **Minkowski** est une **famille de distances réglée par un paramètre p**. Avec p=1 on obtient Manhattan, avec p=2 l'euclidienne : un seul code pour les deux.

## Analogie

Un curseur entre « suivre les rues » et « couper à vol d'oiseau ».

## En pratique

```python
from scipy.spatial.distance import minkowski

a, b = [0, 0], [3, 4]
print(minkowski(a, b, p=1))  # Manhattan : 7.0
print(minkowski(a, b, p=2))  # euclidienne : 5.0
```

## Pièges courants

- Prendre p inférieur à 1 pour une vraie distance : garder p au moins égal à 1.
- Régler p sans mise à l'échelle : standardiser les variables d'abord.

## À retenir

- p=1 Manhattan, p=2 euclidienne.
- Métrique par défaut du KNN de scikit-learn.
