---
mot: LBFGS
titre: "L-BFGS"
niveau: 1
voir_aussi: [ALGORITHM, FITTING, SHRINKAGE]
docs:
  - titre: "SciPy – L-BFGS-B"
    url: https://docs.scipy.org/doc/scipy/reference/optimize.minimize-lbfgsb.html
defis:
  - affirmation: "L-BFGS gère la pénalité L1 dans scikit-learn."
    reponse: faux
    explication: "Il faut un autre solveur."
    phrase: "Lui demander une pénalité L1 : choisir un autre solveur, comme `saga`."
  - affirmation: "L-BFGS ne garde qu'un historique limité."
    reponse: vrai
    explication: "D'où le L."
    phrase: "Solveur à mémoire limitée."
---

## Définition

**LBFGS** est un **solveur qui cherche le minimum d'une fonction en estimant sa courbure** avec peu de mémoire. C'est celui par défaut de la régression logistique de scikit-learn.

## Analogie

Descendre une montagne en se rappelant seulement ses derniers pas pour deviner la pente.

## En pratique

```python
from sklearn.linear_model import LogisticRegression

X, y = [[0], [1], [2], [3]], [0, 0, 1, 1]
m = LogisticRegression(solver="lbfgs", max_iter=200)   # le solveur
m.fit(X, y)
print(m.n_iter_)                                       # itérations utilisées
```

## Pièges courants

- Lui demander une pénalité L1 : choisir un autre solveur, comme `saga`.
- Ignorer l'avertissement de convergence : standardiser les variables ou augmenter `max_iter`.

## À retenir

- Solveur à mémoire limitée.
- La mise à l'échelle l'aide à converger.
