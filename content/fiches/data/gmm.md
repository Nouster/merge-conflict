---
mot: GMM
titre: GMM (mélange de gaussiennes)
niveau: 3
voir_aussi: [GAUSSIAN, KMEANS, MIXTURE]
docs:
  - titre: scikit-learn – Gaussian mixture models
    url: https://scikit-learn.org/stable/modules/mixture.html
defis:
  - affirmation: "Un GMM donne à chaque point une probabilité d'appartenir à chaque composante."
    reponse: vrai
    explication: "C'est une affectation souple."
    phrase: "L'affectation est souple : des probabilités, pas un seul groupe."
  - affirmation: "L'algorithme EM trouve toujours le meilleur ajustement global."
    reponse: faux
    explication: "Il peut s'arrêter sur un optimum local."
    phrase: "Se fier à un seul départ : EM peut s'arrêter sur un optimum local, augmenter `n_init`."
---

## Définition

Un GMM décrit les données comme **un mélange de plusieurs lois normales**, chacune avec son poids, son centre et sa covariance. Il est ajusté par l'algorithme EM.

## Analogie

Une foule faite de plusieurs familles : chacun ressemble plus ou moins à chacune.

## En pratique

```python
import numpy as np
from sklearn.mixture import GaussianMixture

rng = np.random.default_rng(0)
X = np.r_[rng.normal(0, 1, (100, 1)), rng.normal(6, 1, (100, 1))]
m = GaussianMixture(n_components=2, n_init=3, random_state=0).fit(X)
print(m.weights_.round(2))
print(m.predict_proba([[3.0]]).round(2))   # affectation souple
```

## Pièges courants

- Se fier à un seul départ : EM peut s'arrêter sur un optimum local, augmenter `n_init`.
- Choisir le nombre de composantes à la vraisemblance seule : elle monte toujours, comparer le BIC ou l'AIC.

## À retenir

- L'affectation est souple : des probabilités, pas un seul groupe.
- BIC et AIC aident à choisir le nombre.
