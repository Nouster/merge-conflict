---
mot: SORT
titre: "sort (trier)"
niveau: 3
voir_aussi: [SERIES, METADATA]
docs:
  - titre: "pandas – DataFrame.sort_values"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.sort_values.html
  - titre: "Python – Sorting techniques"
    url: https://docs.python.org/3/howto/sorting.html
defis:
  - affirmation: "Trier range les éléments selon une clé."
    reponse: vrai
    explication: "La clé décide de l'ordre."
    phrase: "Trier, c'est **ranger les éléments selon une clé pour lire un classement**."
  - affirmation: "`df.sort_values(...)` trie par défaut la table elle-même."
    reponse: faux
    explication: "Il renvoie une copie."
    phrase: "Appeler `df.sort_values(...)` sans garder le résultat : le réaffecter."
---

## Définition

Trier, c'est **ranger les éléments selon une clé pour lire un classement**. En production, il sert à extraire les meilleurs scores ou à ordonner des données dans le temps.

## Analogie

Classer des dossiers par urgence avant de commencer sa journée.

## En pratique

```python
import numpy as np
import pandas as pd

proba = np.array([0.2, 0.9, 0.5])
top = np.argsort(-proba)[:2]        # indices des 2 meilleurs
print(top)                          # [1 2]

df = pd.DataFrame({"score": proba})
print(df.sort_values("score", ascending=False))  # df inchangé
```

## Pièges courants

- Appeler `df.sort_values(...)` sans garder le résultat : le réaffecter.
- Découper train et test sans trier une série temporelle : trier par date avant la coupe.

## À retenir

- pandas renvoie une copie par défaut.
- `argsort` donne des positions.
