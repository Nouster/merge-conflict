---
mot: RFE
titre: "Recursive Feature Elimination"
niveau: 2
voir_aussi: [WRAPPER, PARSIMONY]
docs:
  - titre: "scikit-learn – Recursive feature elimination"
    url: https://scikit-learn.org/stable/modules/feature_selection.html
defis:
  - affirmation: "La RFE réentraîne le modèle après chaque retrait."
    reponse: vrai
    explication: "Les importances sont recalculées."
    phrase: "Le modèle est réentraîné à chaque tour."
  - affirmation: "La RFE part d'un ensemble vide et ajoute des variables."
    reponse: faux
    explication: "Elle part de tout et retire."
    phrase: "Elle part de toutes les variables, à l'inverse d'une sélection ascendante."
---

## Définition

La **RFE** (Recursive Feature Elimination) **entraîne un modèle, retire les variables les moins importantes, puis recommence**. Elle part de toutes les variables, à l'inverse d'une sélection ascendante.

## Analogie

Un concours à éliminations : à chaque tour le plus faible sort, et l'on rejoue.

## En pratique

```python
from sklearn.datasets import make_classification
from sklearn.feature_selection import RFE
from sklearn.linear_model import LogisticRegression

X, y = make_classification(n_samples=100, n_features=8, random_state=0)
rfe = RFE(LogisticRegression(), n_features_to_select=3).fit(X, y)
print(rfe.ranking_)  # 1 = variable conservée
```

## Pièges courants

- Comparer des coefficients d'un modèle linéaire sans mise à l'échelle : l'importance est faussée ; standardiser d'abord.
- Fixer le nombre de variables au hasard : laisser `RFECV` le choisir par validation croisée.

## À retenir

- Retrait progressif.
- Le modèle est réentraîné à chaque tour.
