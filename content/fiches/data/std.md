---
mot: STD
titre: "Écart-type"
niveau: 2
voir_aussi: [MIN, SCALER, CONFIDENCE]
docs:
  - titre: "NumPy – std"
    url: https://numpy.org/doc/stable/reference/generated/numpy.std.html
defis:
  - affirmation: "Par défaut, NumPy et pandas ne calculent pas la même std."
    reponse: vrai
    explication: "Leurs `ddof` diffèrent."
    phrase: "Attendre le même résultat de NumPy et pandas : leurs `ddof` par défaut diffèrent ; le préciser."
  - affirmation: "La variance s'exprime dans la même unité que les données."
    reponse: faux
    explication: "Elle est au carré."
    phrase: "La variance en est le carré, moins facile à lire."
---

## Définition

La **std** (écart-type) mesure **la dispersion autour de la moyenne, dans l'unité des données**. La variance en est le carré, moins facile à lire.

## Analogie

La régularité d'un bus : même horaire moyen, mais des retards plus ou moins dispersés.

## En pratique

```python
import numpy as np
import pandas as pd

x = [10, 12, 14]
print(np.std(x))          # divise par n
print(pd.Series(x).std()) # divise par n - 1
```

## Pièges courants

- Attendre le même résultat de NumPy et pandas : leurs `ddof` par défaut diffèrent ; le préciser.
- Résumer une distribution très asymétrique par moyenne et écart-type : préférer médiane et quartiles.

## À retenir

- Même unité que les données.
- Sensible aux valeurs extrêmes.
