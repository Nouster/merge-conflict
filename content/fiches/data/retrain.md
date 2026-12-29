---
mot: RETRAIN
titre: "Réentraînement"
niveau: 3
voir_aussi: [MONITOR, DEPLOY, SCORER]
docs:
  - titre: "scikit-learn – clone"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.base.clone.html
  - titre: "Google – Rules of Machine Learning"
    url: https://developers.google.com/machine-learning/guides/rules-of-ml
defis:
  - affirmation: "Réentraîner ajuste à nouveau le modèle sur des données plus récentes."
    reponse: vrai
    explication: "Le monde change, le modèle non."
    phrase: "Réentraîner, c'est **ajuster à nouveau un modèle sur des données plus récentes pour suivre un monde qui change**."
  - affirmation: "Un modèle réentraîné peut être mis en ligne sans aucune barrière."
    reponse: faux
    explication: "Il peut être moins bon."
    phrase: "Automatiser la mise en ligne sans barrière : exiger un score minimal sur un jeu de test."
---

## Définition

Réentraîner, c'est **ajuster à nouveau un modèle sur des données plus récentes pour suivre un monde qui change**. Le candidat doit battre l'ancien avant de le remplacer.

## Analogie

Mettre à jour une carte routière, puis vérifier qu'elle est meilleure avant de jeter l'ancienne.

## En pratique

```python
from sklearn.base import clone
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression

X, y = make_classification(n_samples=300, random_state=0)
ancien = LogisticRegression().fit(X[:100], y[:100])
nouveau = clone(ancien).fit(X[:200], y[:200])  # mêmes réglages
# on ne remplace que si le candidat fait au moins aussi bien
if nouveau.score(X[200:], y[200:]) >= ancien.score(X[200:], y[200:]):
    print("promotion du nouveau modèle")
```

## Pièges courants

- Automatiser la mise en ligne sans barrière : exiger un score minimal sur un jeu de test.
- Réentraîner sur les seules prédictions passées du modèle : collecter de vraies étiquettes.

## À retenir

- Déclenché par le temps ou la dérive.
- Comparer avant de promouvoir.
