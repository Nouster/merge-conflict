---
mot: NESTED
titre: "Nested (imbriqué : validation croisée)"
niveau: 3
voir_aussi: [KFOLD, OPTIMIZE, LEAK]
docs:
  - titre: scikit-learn – Nested versus non-nested cross-validation
    url: https://scikit-learn.org/stable/auto_examples/model_selection/plot_nested_cross_validation_iris.html
defis:
  - affirmation: "Une validation imbriquée sépare le réglage de l'évaluation."
    reponse: vrai
    explication: "Deux boucles distinctes."
    phrase: "La boucle interne règle, la boucle externe juge."
  - affirmation: "Le `best_score_` d'une recherche est une estimation neutre de la généralisation."
    reponse: faux
    explication: "Il a servi à choisir."
    phrase: "Publier `best_score_` comme performance finale : il est optimiste, évaluer avec une boucle externe ou un jeu jamais vu."
---

## Définition

« Nested » veut dire imbriqué : en évaluation, **une validation croisée de réglage placée à l'intérieur d'une autre qui note**. En suivi d'expériences, ce sont des essais rattachés à un essai parent.

## Analogie

Un concours où les jurés d'entraînement ne sont jamais ceux de l'examen final.

## En pratique

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import GridSearchCV, cross_val_score
from sklearn.svm import SVC

X, y = load_iris(return_X_y=True)
interne = GridSearchCV(SVC(), {"C": [0.1, 1, 10]}, cv=3)  # règle
score = cross_val_score(interne, X, y, cv=5)             # juge
print(score.mean())
```

## Pièges courants

- Publier `best_score_` comme performance finale : il est optimiste, évaluer avec une boucle externe ou un jeu jamais vu.
- Croire la boucle externe gratuite : le coût se multiplie, prévoir le nombre total d'entraînements.

## À retenir

- La boucle interne règle, la boucle externe juge.
- Plus fiable, mais nettement plus coûteux.
