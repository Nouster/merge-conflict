---
mot: SGD
titre: "SGD (descente de gradient stochastique)"
niveau: 1
voir_aussi: [ONLINE, SAGA, LBFGS]
docs:
  - titre: "scikit-learn – Stochastic Gradient Descent"
    url: https://scikit-learn.org/stable/modules/sgd.html
defis:
  - affirmation: "La SGD convient aux gros volumes de données."
    reponse: vrai
    explication: "Chaque pas coûte peu."
    phrase: "peu coûteux, ce qui convient aux gros volumes"
  - affirmation: "Un pas d'apprentissage énorme garantit une convergence rapide."
    reponse: faux
    explication: "La perte peut diverger."
    phrase: "le réduire, sinon la perte diverge"
---

## Définition

La SGD ajuste les poids **pas à pas, à partir d'un exemple ou d'un petit lot tiré au hasard**. Chaque pas est approximatif mais peu coûteux, ce qui convient aux gros volumes.

## Analogie

Descendre une montagne dans le brouillard en tâtant la pente sous ses pieds.

## En pratique

```python
from sklearn.linear_model import SGDRegressor

X, y = [[0.0], [1.0], [2.0]], [0.0, 2.0, 4.0]
model = SGDRegressor(max_iter=1000, tol=None).fit(X, y)  # pas à pas
print(model.coef_)
```

## Pièges courants

- Oublier de mettre les variables à l'échelle : standardiser, sinon la descente zigzague.
- Choisir un pas énorme pour aller vite : le réduire, sinon la perte diverge.

## À retenir

- Rapide par pas bon marché.
- Sensible au pas et à l'échelle.
