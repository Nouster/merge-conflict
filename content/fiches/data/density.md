---
mot: DENSITY
titre: "Densité"
niveau: 1
voir_aussi: [DBSCAN, OUTLIER]
docs:
  - titre: "scikit-learn – Density Estimation"
    url: https://scikit-learn.org/stable/modules/density.html
defis:
  - affirmation: "Une densité de probabilité ne peut jamais dépasser 1."
    reponse: faux
    explication: "Elle peut dépasser 1 sur un intervalle étroit."
    phrase: "Lire une valeur de densité comme une probabilité : seule l'aire sous la courbe en est une."
  - affirmation: "Un point sans voisin proche se trouve dans une zone de faible densité."
    reponse: vrai
    explication: "C'est la définition."
    phrase: "Dense = beaucoup de voisins proches."
---

## Définition

La **density** dit à quel point **les points se serrent dans une région**. Elle permet de repérer des groupes de forme libre et de signaler les points isolés.

## Analogie

Vue de nuit : les villes brillent là où les lumières se serrent, les fermes isolées restent des points.

## En pratique

```python
import numpy as np

x = np.array([1.0, 1.1, 1.2, 8.0])
voisins = [(np.abs(x - p) < 0.5).sum() for p in x]
print(voisins)  # beaucoup de voisins = zone dense
```

## Pièges courants

- Lire une valeur de densité comme une probabilité : seule l'aire sous la courbe en est une.
- Choisir le rayon au hasard : trop petit tout est isolé, trop grand tout fusionne.

## À retenir

- Dense = beaucoup de voisins proches.
- Utile pour le clustering et la détection d'anomalies.
