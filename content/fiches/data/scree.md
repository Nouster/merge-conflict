---
mot: SCREE
titre: "Scree plot"
niveau: 2
voir_aussi: [BIPLOT, EDA]
docs:
  - titre: "scikit-learn – Decomposition (PCA)"
    url: https://scikit-learn.org/stable/modules/decomposition.html
defis:
  - affirmation: "Le scree plot aide à choisir le nombre de composantes."
    reponse: vrai
    explication: "On coupe au coude."
    phrase: "On repère le coude après lequel les composantes n'apportent presque plus rien."
  - affirmation: "Le coude donne toujours un nombre de composantes incontestable."
    reponse: faux
    explication: "Il reste subjectif."
    phrase: "Traiter le coude comme une règle exacte : vérifier aussi la variance cumulée et le score final."
---

## Définition

Un scree plot affiche **la variance expliquée par chaque composante, de la plus grande à la plus petite**. On repère le coude après lequel les composantes n'apportent presque plus rien.

## Analogie

Un éboulis au pied d'une falaise : la paroi chute, puis les cailloux s'étalent presque à plat.

## En pratique

```python
import numpy as np
import matplotlib.pyplot as plt
from sklearn.decomposition import PCA

X = np.random.default_rng(0).normal(size=(100, 5)) * [5, 3, 1, 0.5, 0.2]
ratios = PCA().fit(X).explained_variance_ratio_
plt.plot(range(1, 6), ratios, marker="o")  # chercher le coude
plt.show()
```

## Pièges courants

- Oublier de mettre à l'échelle des unités différentes : standardiser avant la PCA.
- Traiter le coude comme une règle exacte : vérifier aussi la variance cumulée et le score final.

## À retenir

- Variance par composante.
- Le coude est un repère visuel.
