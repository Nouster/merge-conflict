---
mot: MISSING
titre: "Valeurs manquantes"
niveau: 2
voir_aussi: [CLEAN, DTYPE]
docs:
  - titre: "pandas – Working with missing data"
    url: https://pandas.pydata.org/docs/user_guide/missing_data.html
defis:
  - affirmation: "Par défaut, la moyenne pandas ignore les valeurs absentes."
    reponse: vrai
    explication: "La moyenne porte sur les seules valeurs connues."
    phrase: "6.0 : le trou est ignoré par défaut"
  - affirmation: "On détecte un trou avec `x == np.nan`."
    reponse: faux
    explication: "NaN n'est égal à rien, pas même à lui-même."
    phrase: "Tester `x == np.nan` pour trouver les trous : employer `isna()`."
---

## Définition

Une valeur **missing** est une **information absente** : elle n'a pas été mesurée, saisie ou transmise. La **raison de l'absence** guide le traitement : supprimer, remplacer ou signaler.

## Analogie

Une case vide dans un bulletin scolaire : l'élève n'a pas eu zéro, on ne connaît simplement pas sa note.

## En pratique

```python
import numpy as np
import pandas as pd

notes = pd.Series([12.0, np.nan, 0.0])
notes.isna()      # seule la 2e valeur est absente
notes.mean()      # 6.0 : le trou est ignoré par défaut
notes.fillna(0).mean()  # 4.0 : le trou est devenu une fausse note
```

## Pièges courants

- Remplacer les trous par 0 sans réfléchir : choisir une stratégie adaptée, car 0 est une mesure.
- Tester `x == np.nan` pour trouver les trous : employer `isna()`.

## À retenir

- Absent n'est pas égal à zéro.
- Chercher pourquoi la valeur manque avant d'agir.
