---
mot: OPTIMIZE
titre: "Optimisation d'hyperparamètres"
niveau: 3
voir_aussi: [OPTUNA, TUNE, SWEEP]
docs:
  - titre: "Optuna – documentation"
    url: https://optuna.readthedocs.io/en/stable/reference/generated/optuna.study.Study.html
  - titre: "SciPy – optimize"
    url: https://docs.scipy.org/doc/scipy/tutorial/optimize.html
defis:
  - affirmation: "Optuna appelle la fonction objectif une fois par essai."
    reponse: vrai
    explication: "Chaque essai propose des valeurs et reçoit un score."
    phrase: "Chaque essai appelle l'objectif avec de nouvelles valeurs et retient le score."
  - affirmation: "On peut optimiser sur le jeu de test sans biaiser le score final."
    reponse: faux
    explication: "Le score devient optimiste."
    phrase: "Optimiser sur le jeu de test : le score devient flatteur, gardez une validation séparée."
---

## Définition

**Optimiser**, c'est **chercher les valeurs qui minimisent ou maximisent un objectif**. Chaque essai appelle l'objectif avec de nouvelles valeurs et retient le score.

## Analogie

Régler une douche : on tourne, on goûte la température, on ajuste.

## En pratique

```python
import optuna

def objective(trial):
    x = trial.suggest_float("x", -10, 10)
    return (x - 2) ** 2

study = optuna.create_study(direction="minimize")
study.optimize(objective, n_trials=30)  # 30 essais
print(study.best_params)
```

## Pièges courants

- Optimiser sur le jeu de test : le score devient flatteur, gardez une validation séparée.
- Oublier le sens : précisez maximize pour un score, la direction par défaut minimise.

## À retenir

- Un objectif, des essais.
- Le test reste intouché.
