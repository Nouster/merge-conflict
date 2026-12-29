---
mot: IQR
titre: "IQR (écart interquartile)"
niveau: 2
voir_aussi: [DISTRIBUTION, TUKEY]
docs:
  - titre: "SciPy – scipy.stats.iqr"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.iqr.html
defis:
  - affirmation: "Une valeur extrême influence peu cette mesure."
    reponse: vrai
    explication: "Elle ne porte que sur la moitié centrale."
    phrase: "Des valeurs extrêmes le modifient peu."
  - affirmation: "Cette mesure va du minimum au maximum."
    reponse: faux
    explication: "C'est la définition de l'étendue."
    phrase: "Confondre avec l'étendue : l'étendue va du minimum au maximum."
---

## Définition

L'**IQR** (interquartile range) est la différence **Q3 − Q1** : il mesure la **dispersion de la moitié centrale**. Des valeurs extrêmes le modifient peu.

## Analogie

Dans une course, on mesure l'écart du peloton central sans tenir compte du tout premier ni du dernier.

## En pratique

```python
import numpy as np

x = np.array([1, 2, 3, 4, 100])
q1, q3 = np.percentile(x, [25, 75])
iqr = q3 - q1                       # 2.0, malgré la valeur 100
suspects = x[x > q3 + 1.5 * iqr]    # [100]
```

## Pièges courants

- Supprimer d'office les points hors de la règle 1,5 : les examiner, ils peuvent être réels.
- Confondre avec l'étendue : l'étendue va du minimum au maximum.

## À retenir

- Q3 moins Q1.
- Robuste aux extrêmes.
