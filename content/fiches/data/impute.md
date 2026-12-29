---
mot: IMPUTE
titre: Imputer
niveau: 2
voir_aussi: [MISSING, MICE, MNAR]
docs:
  - titre: scikit-learn – Imputation of missing values
    url: https://scikit-learn.org/stable/modules/impute.html
defis:
  - affirmation: "La valeur de remplacement doit s'apprendre sur le train seul."
    reponse: vrai
    explication: "Sinon le test influence le modèle."
    phrase: "Calculer la valeur de remplacement sur tout le jeu : le test fuite, l'apprendre sur le train seulement."
  - affirmation: "Imputer consiste à supprimer les lignes incomplètes."
    reponse: faux
    explication: "On remplit au lieu de jeter."
    phrase: "Imputer, c'est **remplacer une valeur manquante par une valeur plausible** au lieu de jeter la ligne."
---

## Définition

Imputer, c'est **remplacer une valeur manquante par une valeur plausible** au lieu de jeter la ligne. La médiane, le mode ou un modèle peuvent fournir cette estimation.

## Analogie

Boucher un trou dans un puzzle avec une pièce dessinée à la main : utile, mais ce n'est pas l'original.

## En pratique

```python
import numpy as np
from sklearn.impute import SimpleImputer

X_train = np.array([[1.0], [np.nan], [3.0], [100.0]])
X_test = np.array([[np.nan]])
imp = SimpleImputer(strategy="median").fit(X_train)  # appris sur le train
print(imp.transform(X_test))
```

## Pièges courants

- Calculer la valeur de remplacement sur tout le jeu : le test fuite, l'apprendre sur le train seulement.
- Oublier que la valeur était absente : ajouter un indicateur avec `add_indicator=True`.

## À retenir

- Estimer plutôt que supprimer.
- `fit` sur le train, `transform` partout.
