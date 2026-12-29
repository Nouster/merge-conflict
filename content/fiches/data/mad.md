---
mot: MAD
titre: "Écart absolu médian (MAD)"
niveau: 2
voir_aussi: [TRIM, KURTOSIS]
docs:
  - titre: "SciPy – median_abs_deviation"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.median_abs_deviation.html
defis:
  - affirmation: "Une valeur aberrante influence peu la MAD."
    reponse: vrai
    explication: "La médiane ignore l'ampleur des extrêmes."
    phrase: "une valeur aberrante la bouge à peine"
  - affirmation: "Pour des données normales, la MAD brute est égale à l'écart-type."
    reponse: faux
    explication: "Il faut un facteur d'environ 1,4826."
    phrase: "Comparer la MAD brute à un écart-type : appliquer le facteur d'environ 1,4826 pour des données normales."
---

## Définition

La MAD (median absolute deviation) est **la médiane des distances à la médiane**. Elle mesure la dispersion comme l'écart-type, mais une valeur aberrante la bouge à peine.

## Analogie

Pour juger les trajets habituels, on regarde l'écart du jour du milieu, pas le jour de la grève.

## En pratique

```python
import numpy as np
from scipy.stats import median_abs_deviation

x = np.array([10, 11, 12, 13, 500])
print(np.std(x))                  # explose
print(median_abs_deviation(x))    # reste à 1
```

## Pièges courants

- Confondre avec l'écart absolu moyen, au même sigle : vérifier la formule de la fonction appelée.
- Comparer la MAD brute à un écart-type : appliquer le facteur d'environ 1,4826 pour des données normales.

## À retenir

- Médiane des écarts à la médiane.
- Robuste aux valeurs extrêmes.
