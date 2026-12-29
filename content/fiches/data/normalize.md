---
mot: NORMALIZE
titre: "Normaliser"
niveau: 2
voir_aussi: [ONEHOT, MAD]
docs:
  - titre: "scikit-learn – normalize"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.normalize.html
defis:
  - affirmation: "normalize de scikit-learn agit par défaut ligne par ligne."
    reponse: vrai
    explication: "Chaque échantillon est traité seul."
    phrase: "**met chaque échantillon (chaque ligne) à une norme de 1**"
  - affirmation: "normalize donne à chaque colonne une moyenne nulle."
    reponse: faux
    explication: "C'est le rôle de StandardScaler."
    phrase: "`StandardScaler`, lui, centre et réduit chaque colonne."
---

## Définition

Dans scikit-learn, `normalize` **met chaque échantillon (chaque ligne) à une norme de 1**. `StandardScaler`, lui, centre et réduit chaque colonne.

## Analogie

Comparer des recettes en proportions : peu importe la taille du plat, seuls comptent les dosages relatifs.

## En pratique

```python
import numpy as np
from sklearn.preprocessing import normalize

X = np.array([[3.0, 4.0], [30.0, 40.0]])
print(normalize(X))  # deux lignes identiques : [0.6, 0.8]
```

## Pièges courants

- Confondre avec la mise à l'échelle des colonnes : pour cela, utiliser `StandardScaler` ou `MinMaxScaler`.
- Normaliser quand la longueur du vecteur est une information : la conserver dans une colonne à part.

## À retenir

- Ligne par ligne, norme 1.
- Le vocabulaire varie : préciser la formule.
