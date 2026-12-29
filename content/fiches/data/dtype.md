---
mot: DTYPE
titre: "dtype (type des éléments)"
niveau: 2
voir_aussi: [CAST, CATEGORY, MISSING]
docs:
  - titre: "NumPy – Data type objects (dtype)"
    url: https://numpy.org/doc/stable/reference/arrays.dtypes.html
defis:
  - affirmation: "Le type et les dimensions d'un tableau sont deux attributs distincts."
    reponse: vrai
    explication: "dtype pour le type, shape pour les dimensions."
    phrase: "`dtype` = type des éléments, `shape` = dimensions."
  - affirmation: "Des chiffres affichés garantissent une colonne numérique."
    reponse: faux
    explication: "Ils peuvent être stockés comme du texte."
    phrase: "Croire qu'une colonne qui affiche des chiffres est numérique : vérifier `df.dtypes`, ce peut être du texte."
---

## Définition

Le **dtype** décrit **le type des éléments d'un tableau ou d'une colonne** : nature et taille en mémoire. Un type homogène permet des calculs rapides et fixe ce qu'on peut y ranger.

## Analogie

L'étiquette d'un casier à vis : tout le casier contient le même format, ce qui permet de piocher sans vérifier chaque vis.

## En pratique

```python
import numpy as np
import pandas as pd

a = np.array([1, 2, 3], dtype=np.int8)   # 1 octet par élément
a.dtype                                  # dtype('int8')
s = pd.Series(["1", "2"])
s.dtype                                  # du texte, pas des nombres
```

## Pièges courants

- Croire qu'une colonne qui affiche des chiffres est numérique : vérifier `df.dtypes`, ce peut être du texte.
- Choisir `int8` pour économiser sans regarder les bornes : vérifier que les valeurs tiennent entre -128 et 127.

## À retenir

- `dtype` = type des éléments, `shape` = dimensions.
- Premier réflexe après un chargement : lire les types.
