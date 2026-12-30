---
mot: SOLVER
titre: Solver
niveau: 2
voir_aussi: [LBFGS, SAGA, SGD]
docs:
  - titre: scikit-learn – Logistic regression solvers
    url: https://scikit-learn.org/stable/modules/linear_model.html
defis:
  - affirmation: "Certaines pénalités ne marchent qu'avec certains solvers."
    reponse: vrai
    explication: "La L1 en est un exemple."
    phrase: "Croire que tous acceptent toute pénalité : la L1 exige par exemple `saga` ou `liblinear`."
  - affirmation: "Changer de solver change le modèle que l'on cherche."
    reponse: faux
    explication: "Seule la méthode de recherche change."
    phrase: "En changer modifie la vitesse et les pénalités possibles, pas le modèle visé."
---

## Définition

Le solver est **l'algorithme qui cherche les coefficients minimisant la fonction de coût**. En changer modifie la vitesse et les pénalités possibles, pas le modèle visé.

## Analogie

Le mode de transport : train ou vélo, la destination reste la même.

## En pratique

```python
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler

X, y = load_iris(return_X_y=True)
X = StandardScaler().fit_transform(X)
for nom in ["lbfgs", "saga"]:
    m = LogisticRegression(solver=nom, max_iter=1000).fit(X, y)  # même but
    print(nom, m.score(X, y))
```

## Pièges courants

- Ignorer l'avertissement de convergence : mettre les variables à l'échelle ou augmenter `max_iter`.
- Croire que tous acceptent toute pénalité : la L1 exige par exemple `saga` ou `liblinear`.

## À retenir

- Il optimise, il ne change pas le modèle.
- L'échelle des variables compte.
