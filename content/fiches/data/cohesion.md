---
mot: COHESION
titre: "Cohésion (clustering)"
niveau: 3
voir_aussi: [SILHOUETTE, INERTIA, WCSS]
docs:
  - titre: "scikit-learn – Clustering performance evaluation"
    url: https://scikit-learn.org/stable/modules/clustering.html
defis:
  - affirmation: "Ajouter des clusters tend à améliorer la cohésion."
    reponse: vrai
    explication: "Les groupes plus petits sont plus resserrés."
    phrase: "Choisir le nombre de clusters sur la seule cohésion : elle s'améliore mécaniquement quand ce nombre monte."
  - affirmation: "La cohésion mesure la distance entre les groupes."
    reponse: faux
    explication: "C'est la séparation qui le fait."
    phrase: "Cohésion : proximité à l'intérieur du groupe."
---

## Définition

La **cohésion** mesure **à quel point les points d'un même groupe sont proches les uns des autres**. On la lit avec la séparation, qui mesure l'éloignement entre groupes.

## Analogie

Dans une soirée, des cercles de discussion serrés sont cohésifs ; des cercles loin les uns des autres sont bien séparés.

## En pratique

```python
import numpy as np
from sklearn.cluster import KMeans

X = np.array([[0.0], [0.2], [5.0], [5.2]])
for k in (1, 2, 4):
    m = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)
    print(k, round(m.inertia_, 2))  # dispersion interne : plus bas
                                    # = plus cohésif
```

## Pièges courants

- Choisir le nombre de clusters sur la seule cohésion : elle s'améliore mécaniquement quand ce nombre monte.
- Comparer des inerties sur des variables non mises à l'échelle : standardiser d'abord.

## À retenir

- Cohésion : proximité à l'intérieur du groupe.
- Séparation : distance entre groupes.
- La silhouette combine les deux.
