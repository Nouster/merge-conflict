---
mot: ICA
titre: "ICA (analyse en composantes indépendantes)"
niveau: 1
voir_aussi: [PCA, SVD, LDA]
docs:
  - titre: "scikit-learn – FastICA"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.FastICA.html
defis:
  - affirmation: "L'ICA ne garantit pas l'ordre des sources retrouvées."
    reponse: vrai
    explication: "L'ordre est arbitraire."
    phrase: "Ordre et amplitude restent indéterminés."
  - affirmation: "ICA et PCA cherchent exactement la même chose."
    reponse: faux
    explication: "Variance et indépendance sont deux objectifs."
    phrase: "La confondre avec la PCA : celle-ci décorrèle selon la variance, l'ICA vise l'indépendance."
---

## Définition

L'**ICA sépare des signaux mélangés en sources statistiquement indépendantes**. Elle retrouve les origines à partir de plusieurs enregistrements du mélange.

## Analogie

Plusieurs micros dans une fête : on veut récupérer la voix de chacun.

## En pratique

```python
import numpy as np
from sklearn.decomposition import FastICA

rng = np.random.default_rng(0)
sources = rng.uniform(-1, 1, size=(500, 2))
melange = sources @ np.array([[1.0, 0.5], [0.4, 1.0]])
print(FastICA(n_components=2).fit_transform(melange)[:3])
```

## Pièges courants

- Attendre les sources dans le bon ordre et à la bonne échelle : ces deux informations sont perdues.
- La confondre avec la PCA : celle-ci décorrèle selon la variance, l'ICA vise l'indépendance.

## À retenir

- Elle démêle des sources indépendantes.
- Ordre et amplitude restent indéterminés.
