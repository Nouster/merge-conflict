---
mot: VAR
titre: "var (variance en code)"
niveau: 2
voir_aussi: [VARIANCE, STD, VIF]
docs:
  - titre: "pandas – DataFrame.var"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.var.html
defis:
  - affirmation: "La variance s'exprime dans le carré de l'unité des données."
    reponse: vrai
    explication: "On élève les écarts au carré."
    phrase: "Son unité est donc le carré de l'unité des données, alors que `std` revient à l'unité d'origine."
  - affirmation: "`np.var` et `Series.var` ont le même diviseur par défaut."
    reponse: faux
    explication: "NumPy divise par n, pandas par n − 1."
    phrase: "Comparer `np.var` et `Series.var` sans regarder `ddof` : fixer `ddof` des deux côtés."
---

## Définition

`var` **calcule la variance : la dispersion des valeurs autour de leur moyenne, au carré**. Son unité est donc le carré de l'unité des données, alors que `std` revient à l'unité d'origine.

## Analogie

La surface d'un carré dont le côté serait l'écart-type : utile pour calculer, peu parlante à lire.

## En pratique

```python
import numpy as np
import pandas as pd

prix = pd.Series([2.0, 4.0, 6.0])
print(prix.var())           # 4.0 : divise par n - 1
print(np.var(prix.values))  # environ 2.67 : divise par n
print(prix.std())           # 2.0 : la racine
```

## Pièges courants

- Lire la variance dans l'unité des données : elle est au carré, `std` est la valeur lisible.
- Comparer `np.var` et `Series.var` sans regarder `ddof` : fixer `ddof` des deux côtés.

## À retenir

- var = std au carré.
- pandas : ddof=1 ; NumPy : ddof=0.
