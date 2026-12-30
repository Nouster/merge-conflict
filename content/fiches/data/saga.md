---
mot: SAGA
titre: "Solveur SAGA"
niveau: 1
voir_aussi: [SGD, LBFGS, LASSO]
docs:
  - titre: "scikit-learn – Linear Models"
    url: https://scikit-learn.org/stable/modules/linear_model.html
defis:
  - affirmation: "La mise à l'échelle des variables n'influence pas la vitesse de SAGA."
    reponse: faux
    explication: "Elle l'influence fortement."
    phrase: "L'utiliser sans mettre les variables à l'échelle : la convergence devient lente."
  - affirmation: "SAGA est une méthode pour trouver les coefficients, pas un type de modèle."
    reponse: vrai
    explication: "Le modèle reste la régression logistique."
    phrase: "Un solveur, pas un modèle."
---

## Définition

**SAGA** est un **algorithme d'optimisation à gradient stochastique**. Il avance exemple par exemple et gère la pénalité L1, utile sur de grands volumes.

## Analogie

Ajuster une recette en goûtant une bouchée à la fois, en gardant en mémoire les essais passés.

## En pratique

```python
from sklearn.linear_model import LogisticRegression

X, y = [[0], [1], [2], [3]], [0, 0, 1, 1]
m = LogisticRegression(solver="saga", max_iter=1000)  # le solveur
print(m.fit(X, y).predict([[3]]))
```

## Pièges courants

- L'utiliser sans mettre les variables à l'échelle : la convergence devient lente.
- Ignorer l'avertissement de non-convergence : augmenter `max_iter` ou standardiser.

## À retenir

- Un solveur, pas un modèle.
- Accepte la pénalité L1.
