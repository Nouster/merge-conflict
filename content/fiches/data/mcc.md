---
mot: MCC
titre: "MCC (coefficient de Matthews)"
niveau: 1
voir_aussi: [MATTHEWS, KAPPA, FBETA]
docs:
  - titre: "scikit-learn – Matthews correlation coefficient"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html#matthews-corrcoef
defis:
  - affirmation: "Le MCC prend en compte les vrais négatifs."
    reponse: vrai
    explication: "Il utilise les quatre cases."
    phrase: "qui utilise les quatre cases de la matrice de confusion"
  - affirmation: "Un MCC de 0 veut dire que toutes les prédictions sont fausses."
    reponse: faux
    explication: "Il indique l'absence de lien."
    phrase: "0 signifie aucun lien, pas 0 % de réussite"
---

## Définition

Le MCC est une **corrélation entre classes réelles et prédites** qui utilise les quatre cases de la matrice de confusion. Il reste parlant quand les classes sont déséquilibrées.

## Analogie

Un bulletin qui note toutes les matières, sans laisser la meilleure cacher la pire.

## En pratique

```python
from sklearn.metrics import matthews_corrcoef

y_true = [1, 1, 0, 0, 0]
y_pred = [1, 0, 0, 0, 0]
print(matthews_corrcoef(y_true, y_pred))  # entre -1 et 1
```

## Pièges courants

- Le lire comme une exactitude : 0 signifie aucun lien, pas 0 % de réussite.
- Se fier à l'exactitude sur des classes rares : comparer aussi le MCC.

## À retenir

- De -1 à 1.
- Utilise les quatre cases.
