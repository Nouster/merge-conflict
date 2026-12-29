---
mot: BASELINE
titre: "Baseline"
niveau: 1
voir_aussi: [METRIC, ALGORITHM, UNDERFIT]
docs:
  - titre: "scikit-learn – DummyClassifier"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html
defis:
  - affirmation: "Un score de 75 % est forcément bon."
    reponse: faux
    explication: "Tout dépend de la baseline."
    phrase: "Annoncer un score sans comparaison : donner aussi celui de la baseline."
  - affirmation: "Une baseline sert de repère aux autres modèles."
    reponse: vrai
    explication: "Elle fixe le minimum à dépasser."
    phrase: "Toujours une baseline."
---

## Définition

Une **baseline** est un **modèle très simple qui sert de point de comparaison**. Un modèle élaboré n'a d'intérêt que s'il fait nettement mieux.

## Analogie

Avant de vanter un raccourci, on chronomètre le trajet habituel.

## En pratique

```python
from sklearn.dummy import DummyClassifier

X = [[0], [1], [2], [3]]
y = [0, 0, 0, 1]
base = DummyClassifier(strategy="most_frequent").fit(X, y)
print(base.score(X, y))     # 0.75 sans rien apprendre d'utile
```

## Pièges courants

- Annoncer un score sans comparaison : donner aussi celui de la baseline.
- Commencer par le modèle le plus complexe : poser d'abord un repère simple.

## À retenir

- Toujours une baseline.
- Battre le repère, sinon simplifier.
