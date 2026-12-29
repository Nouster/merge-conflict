---
mot: MICE
titre: "MICE"
niveau: 2
voir_aussi: [FILL, SAMPLE]
docs:
  - titre: "scikit-learn – Imputation of missing values"
    url: https://scikit-learn.org/stable/modules/impute.html
defis:
  - affirmation: "MICE prédit chaque colonne trouée à partir des autres."
    reponse: vrai
    explication: "C'est le principe des équations chaînées."
    phrase: "**MICE** (imputation multiple par équations chaînées) **remplit les trous colonne par colonne, chacune prédite à partir des autres**, en plusieurs tours."
  - affirmation: "Une valeur imputée est aussi sûre qu'une valeur mesurée."
    reponse: faux
    explication: "Elle reste une estimation incertaine."
    phrase: "Ne garder qu'un seul tirage et l'analyser comme des mesures réelles : l'incertitude disparaît ; produire plusieurs jeux et combiner les résultats."
---

## Définition

**MICE** (imputation multiple par équations chaînées) **remplit les trous colonne par colonne, chacune prédite à partir des autres**, en plusieurs tours. Elle produit plusieurs versions complétées pour garder trace de l'incertitude, là où la moyenne n'en donne qu'une.

## Analogie

Une grille de mots croisés : chaque mot deviné aide les voisins, puis on revient corriger.

## En pratique

```python
import numpy as np
from sklearn.experimental import enable_iterative_imputer  # noqa: F401
from sklearn.impute import IterativeImputer

X = np.array([[1, 2], [2, 4], [3, np.nan], [np.nan, 8], [5, 10]])
imp = IterativeImputer(sample_posterior=True, random_state=0)  # inspiré de MICE
print(imp.fit_transform(X))
```

## Pièges courants

- Ne garder qu'un seul tirage et l'analyser comme des mesures réelles : l'incertitude disparaît ; produire plusieurs jeux et combiner les résultats.
- Ajuster l'imputation sur tout le jeu avant la découpe : le test fuit ; l'ajuster sur l'entraînement seul.

## À retenir

- Chaque colonne prédite par les autres.
- Plusieurs jeux complétés.
