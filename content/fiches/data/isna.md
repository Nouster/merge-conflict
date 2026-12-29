---
mot: ISNA
titre: "isna"
niveau: 3
voir_aussi: [FILLNA, MISSING, DESCRIBE]
docs:
  - titre: "pandas – DataFrame.isna"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.isna.html
defis:
  - affirmation: "La moyenne du masque donne la part de valeurs manquantes."
    reponse: vrai
    explication: "True compte pour 1."
    phrase: "`mean()` donne le taux de manquants."
  - affirmation: "`isna` considère une chaîne vide comme manquante."
    reponse: faux
    explication: "Une chaîne vide est une valeur."
    phrase: "Croire qu'une chaîne vide est détectée : la convertir d'abord en valeur manquante."
---

## Définition

`isna` **renvoie un masque booléen des valeurs manquantes** (`NaN`, `None`, `NaT`). Sa moyenne donne un taux de trous, un contrôle simple avant de prédire.

## Analogie

Un surligneur passé sur toutes les cases vides d'un formulaire.

## En pratique

```python
import numpy as np
import pandas as pd

batch = pd.DataFrame({"age": [30, np.nan, 41, np.nan]})

taux = batch["age"].isna().mean()     # part de trous
print(taux)                           # 0.5
print((batch["age"] == np.nan).sum()) # 0 : ne trouve rien
```

## Pièges courants

- Chercher les trous avec `== np.nan` : utiliser `isna()`.
- Croire qu'une chaîne vide est détectée : la convertir d'abord en valeur manquante.

## À retenir

- Masque de même forme.
- `mean()` donne le taux de manquants.
- À surveiller lot après lot.
