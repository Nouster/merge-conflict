---
mot: KFOLD
titre: "Validation croisée k-fold"
niveau: 2
voir_aussi: [BENCHMARK, DUPLICATE]
docs:
  - titre: "scikit-learn – KFold"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.KFold.html
defis:
  - affirmation: "Chaque observation sert exactement une fois au test."
    reponse: vrai
    explication: "Les blocs de test ne se recouvrent pas."
    phrase: "chaque bloc sert une fois de test"
  - affirmation: "KFold conserve toujours la proportion des classes dans chaque bloc."
    reponse: faux
    explication: "C'est le rôle de la version stratifiée."
    phrase: "Contrairement à la version stratifiée, `KFold` ne cherche pas à conserver la proportion des classes."
---

## Définition

La validation croisée k-fold **découpe les données en k blocs, et chaque bloc sert une fois de test** pendant que les k-1 autres entraînent. Contrairement à la version stratifiée, `KFold` ne cherche pas à conserver la proportion des classes.

## Analogie

Cinq élèves se corrigent à tour de rôle : chacun passe une fois l'examen, les autres l'aident à réviser.

## En pratique

```python
import numpy as np
from sklearn.model_selection import KFold

X = np.arange(10).reshape(-1, 1)
cv = KFold(n_splits=5, shuffle=True, random_state=0)
for train, test in cv.split(X):
    print(train, test)  # chaque ligne est testée une seule fois
```

## Pièges courants

- Mélanger une série temporelle : utiliser `TimeSeriesSplit` pour ne pas apprendre le futur.
- Ajuster le scaler sur tout le jeu avant la boucle : le mettre dans un Pipeline, ajusté sur chaque train.
- Séparer des lignes d'un même patient : utiliser `GroupKFold`.

## À retenir

- k entraînements, k scores.
- Regarder la moyenne et la dispersion.
