---
mot: DISTRIBUTION
titre: "Distribution"
niveau: 2
voir_aussi: [CLT, IQR, SWARM]
docs:
  - titre: "seaborn – Visualizing distributions of data"
    url: https://seaborn.pydata.org/tutorial/distributions.html
defis:
  - affirmation: "La moyenne seule ne décrit pas la forme des valeurs."
    reponse: vrai
    explication: "Des formes très différentes partagent une moyenne."
    phrase: "Un seul résumé, comme la moyenne, en cache la forme."
  - affirmation: "On peut supposer toute variable normale."
    reponse: faux
    explication: "De nombreuses variables ne le sont pas."
    phrase: "Supposer une loi normale sans regarder : tracer un histogramme d'abord."
---

## Définition

Une **distribution** décrit **comment les valeurs d'une variable se répartissent** : lesquelles sont fréquentes, rares, groupées ou étalées. Un seul résumé, comme la moyenne, en cache la forme.

## Analogie

Le relief d'une plage après la marée : où le sable s'accumule, où il n'y en a presque pas.

## En pratique

```python
import numpy as np
import seaborn as sns

rng = np.random.default_rng(0)
x = np.r_[rng.normal(20, 2, 300), rng.normal(40, 3, 100)]  # deux bosses
x.mean()                 # entre les deux, là où il y a peu de points
sns.histplot(x, bins=30)  # montre la forme
```

## Pièges courants

- Résumer par la seule moyenne : regarder aussi la forme et la dispersion.
- Supposer une loi normale sans regarder : tracer un histogramme d'abord.

## À retenir

- Forme, centre, dispersion.
- Toujours visualiser.
