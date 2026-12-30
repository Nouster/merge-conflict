---
mot: BIPLOT
titre: "Biplot"
niveau: 2
voir_aussi: [SCREE, EDA]
docs:
  - titre: "R – biplot"
    url: https://stat.ethz.ch/R-manual/R-devel/library/stats/html/biplot.html
defis:
  - affirmation: "Un biplot montre à la fois les observations et les variables."
    reponse: vrai
    explication: "C'est son principe."
    phrase: "**superpose sur un même plan les individus (points) et les variables (flèches)**"
  - affirmation: "La longueur des flèches se compare directement aux distances entre points."
    reponse: faux
    explication: "Les échelles diffèrent."
    phrase: "Comparer la longueur d'une flèche à la distance entre points : les deux échelles sont distinctes."
---

## Définition

Un biplot **superpose sur un même plan les individus (points) et les variables (flèches)**, typiquement après une PCA. Un nuage des composantes seul ne dit pas quelles variables tirent les points.

## Analogie

Une carte avec les villes et une rose des vents : on voit où est chacun et dans quelle direction ça tire.

## En pratique

```python
import numpy as np
import matplotlib.pyplot as plt
from sklearn.decomposition import PCA

X = np.random.default_rng(0).normal(size=(50, 3))
pca = PCA(n_components=2)
scores = pca.fit_transform(X)
plt.scatter(scores[:, 0], scores[:, 1])          # individus
for nom, (a, b) in zip("abc", pca.components_.T):
    plt.arrow(0, 0, 2 * a, 2 * b, head_width=0.1)  # variables
    plt.text(2.2 * a, 2.2 * b, nom)
plt.show()
```

## Pièges courants

- Comparer la longueur d'une flèche à la distance entre points : les deux échelles sont distinctes.
- Interpréter les angles quand les deux axes expliquent peu de variance : vérifier d'abord cette part.

## À retenir

- Points et flèches ensemble.
- Flèches proches : variables corrélées dans ce plan.
