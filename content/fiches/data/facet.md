---
mot: FACET
titre: Facette
niveau: 2
voir_aussi: [SUBPLOT, SEABORN, JOINTPLOT]
docs:
  - titre: seaborn – FacetGrid
    url: https://seaborn.pydata.org/generated/seaborn.FacetGrid.html
defis:
  - affirmation: "Des échelles différentes d'une case à l'autre peuvent tromper."
    reponse: vrai
    explication: "La hauteur ne veut plus dire la même chose."
    phrase: "Laisser chaque case choisir son échelle : la comparaison trompe, garder des axes partagés."
  - affirmation: "Une facette superpose tous les groupes sur un seul graphique."
    reponse: faux
    explication: "Chaque groupe a sa case."
    phrase: "Une facette est **un petit graphique consacré à un sous-groupe des données, répété pour chaque valeur d'une variable**."
---

## Définition

Une facette est **un petit graphique consacré à un sous-groupe des données, répété pour chaque valeur d'une variable**. Toutes partagent le même codage, et d'ordinaire les mêmes axes, pour comparer sans effort.

## Analogie

Une planche de photos d'identité : même cadrage pour tous, les différences sautent aux yeux.

## En pratique

```python
import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

df = pd.DataFrame({"x": [1, 2, 1, 2], "y": [3, 4, 9, 7],
                   "ville": ["Lyon", "Lyon", "Brest", "Brest"]})
sns.relplot(data=df, x="x", y="y", col="ville")  # une case par ville
plt.show()
```

## Pièges courants

- Laisser chaque case choisir son échelle : la comparaison trompe, garder des axes partagés.
- Découper sur une variable à cinquante valeurs : illisible, regrouper ou filtrer d'abord.

## À retenir

- Un sous-groupe par case.
- Axes communs pour comparer.
