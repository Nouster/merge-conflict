---
mot: STUMPS
titre: "Stumps en boosting"
niveau: 1
voir_aussi: [STUMP, ADABOOST]
docs:
  - titre: "scikit-learn – Ensembles (AdaBoost)"
    url: https://scikit-learn.org/stable/modules/ensemble.html
defis:
  - affirmation: "Un ensemble de stumps ne peut jamais faire mieux qu'un seul d'entre eux."
    reponse: faux
    explication: "Chacun corrige les précédents."
    phrase: "Croire qu'un modèle faible donne un ensemble faible : la succession de corrections le renforce."
  - affirmation: "Des stumps très simples peuvent former ensemble un modèle précis."
    reponse: vrai
    explication: "C'est l'idée du boosting."
    phrase: "Des briques très simples."
---

## Définition

Les **stumps** sont des **arbres à une seule question, employés en série**. En boosting, chacun corrige un peu les erreurs des précédents, et l'ensemble devient précis.

## Analogie

Une équipe où chacun ne connaît qu'une règle simple, mais complète celles des autres.

## En pratique

```python
from sklearn.ensemble import AdaBoostClassifier
from sklearn.tree import DecisionTreeClassifier

base = DecisionTreeClassifier(max_depth=1)  # la souche
modele = AdaBoostClassifier(estimator=base, n_estimators=100)
print(modele)
```

## Pièges courants

- Croire qu'un modèle faible donne un ensemble faible : la succession de corrections le renforce.
- Empiler sans limite : choisir le nombre de souches par validation.

## À retenir

- Des briques très simples.
- Leur force vient de l'enchaînement.
