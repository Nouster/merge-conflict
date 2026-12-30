---
mot: MIN
titre: "Minimum"
niveau: 2
voir_aussi: [STD, SCALER, FILL]
docs:
  - titre: "NumPy – min"
    url: https://numpy.org/doc/stable/reference/generated/numpy.min.html
defis:
  - affirmation: "`np.min` renvoie NaN si le tableau en contient un."
    reponse: vrai
    explication: "Le trou se propage."
    phrase: "Attendre de NumPy qu'il saute les NaN : utiliser `np.nanmin`."
  - affirmation: "La médiane réagit autant que le minimum à une valeur aberrante."
    reponse: faux
    explication: "Elle y résiste."
    phrase: "Contrairement à la médiane, une seule valeur aberrante suffit à le déplacer, ce qui en fait un bon détecteur d'erreurs."
---

## Définition

Le **min** est **la plus petite valeur** d'un ensemble. Contrairement à la médiane, une seule valeur aberrante suffit à le déplacer, ce qui en fait un bon détecteur d'erreurs.

## Analogie

La température la plus basse du mois : un capteur défaillant et elle devient absurde.

## En pratique

```python
import numpy as np
import pandas as pd

x = [3.0, np.nan, -999.0]
print(np.min(x))           # nan : le trou se propage
print(pd.Series(x).min())  # -999.0 : le trou est ignoré
```

## Pièges courants

- Ignorer un minimum absurde comme -999 : c'est souvent un code de valeur manquante ; le convertir.
- Attendre de NumPy qu'il saute les NaN : utiliser `np.nanmin`.

## À retenir

- Plus petite valeur.
- Un contrôle rapide de qualité.
