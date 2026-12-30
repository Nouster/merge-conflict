---
mot: BENCHMARK
titre: "Benchmark"
niveau: 2
voir_aussi: [KFOLD, ABLATION, TRADEOFF]
docs:
  - titre: "OpenML – Benchmarking suites"
    url: https://docs.openml.org/benchmark/
defis:
  - affirmation: "Un benchmark impose les mêmes conditions à tous les modèles."
    reponse: vrai
    explication: "Sinon la comparaison est faussée."
    phrase: "**une épreuve commune et reproductible (mêmes données, même découpage, même mesure) pour comparer des solutions**"
  - affirmation: "Le meilleur modèle d'un benchmark sera le meilleur sur toutes les données."
    reponse: faux
    explication: "Le classement dépend de l'épreuve."
    phrase: "Un bon rang ne garantit rien sur vos données."
---

## Définition

Un benchmark est **une épreuve commune et reproductible (mêmes données, même découpage, même mesure) pour comparer des solutions**. Une baseline est autre chose : le modèle simple qui sert de point de comparaison.

## Analogie

Une course sur la même piste, avec le même chronomètre, pour tous les coureurs.

## En pratique

```python
from sklearn.datasets import make_classification
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import KFold, cross_val_score

X, y = make_classification(random_state=0)
cv = KFold(n_splits=5, shuffle=True, random_state=0)  # mêmes blocs pour tous
for modele in (DummyClassifier(), LogisticRegression()):
    scores = cross_val_score(modele, X, y, cv=cv)
    print(type(modele).__name__, scores.mean(), scores.std())
```

## Pièges courants

- Comparer des scores obtenus sur des découpages différents : fixer les mêmes pour tous.
- Régler ses hyperparamètres sur le test du benchmark : garder ce jeu pour la mesure finale.

## À retenir

- Même épreuve pour tous.
- Un bon rang ne garantit rien sur vos données.
