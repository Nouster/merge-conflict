---
mot: MATTHEWS
titre: "Coefficient de Matthews"
niveau: 1
voir_aussi: [MCC, CONFUSION, KAPPA]
docs:
  - titre: "scikit-learn – Metrics and scoring"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html
defis:
  - affirmation: "Ce coefficient reste informatif quand les classes sont déséquilibrées."
    reponse: vrai
    explication: "Il regarde les quatre cases."
    phrase: "Utile quand les classes sont déséquilibrées."
  - affirmation: "Un coefficient de 0 signifie que toutes les réponses sont fausses."
    reponse: faux
    explication: "C'est le niveau du hasard."
    phrase: "Lire 0 comme tout faux : 0 signifie pas mieux que le hasard, -1 l'opposé systématique."
---

## Définition

Le coefficient de Matthews est **une corrélation entre classes réelles et prédites, de -1 à 1**. Il tient compte des quatre cases de la matrice de confusion.

## Analogie

Un juge qui n'applaudit que si l'on réussit à la fois avec les oui et avec les non.

## En pratique

```python
from sklearn.metrics import matthews_corrcoef

y_true = [1, 0, 0, 0]
y_pred = [0, 0, 0, 0]  # toujours « non »
print(matthews_corrcoef(y_true, y_pred))  # 0 malgré 75 % de réussite
```

## Pièges courants

- Lire 0 comme tout faux : 0 signifie pas mieux que le hasard, -1 l'opposé systématique.
- Le traiter comme un pourcentage : c'est une corrélation qui peut être négative.

## À retenir

- 1 parfait, 0 hasard, -1 inversé.
- Utile quand les classes sont déséquilibrées.
