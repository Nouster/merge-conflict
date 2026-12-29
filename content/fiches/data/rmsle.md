---
mot: RMSLE
titre: "RMSLE"
niveau: 1
voir_aussi: [MSLE, MAE, MAPE]
docs:
  - titre: "scikit-learn – root_mean_squared_log_error"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.root_mean_squared_log_error.html
defis:
  - affirmation: "La RMSLE convient à une cible positive aux ordres de grandeur variés."
    reponse: vrai
    explication: "Elle compare des rapports."
    phrase: "Elle regarde des rapports plus que des écarts."
  - affirmation: "Surestimer et sous-estimer de 50 donnent la même RMSLE."
    reponse: faux
    explication: "La sous-estimation est plus pénalisée."
    phrase: "Croire qu'elle punit pareil les deux sens : à écart égal, sous-estimer coûte davantage."
---

## Définition

La **RMSLE est la RMSE calculée sur les logarithmes des valeurs augmentées de 1**. Elle juge surtout l'erreur relative, utile quand la cible va de quelques unités à des millions.

## Analogie

Se tromper de 10 euros sur un café est énorme, sur une voiture c'est invisible.

## En pratique

```python
import numpy as np

reel = np.array([10.0, 1000.0])
prevu = np.array([20.0, 1100.0])
ecart = np.log1p(prevu) - np.log1p(reel)  # écart des logarithmes
print(np.sqrt(np.mean(ecart ** 2)))
```

## Pièges courants

- L'appliquer à des valeurs négatives : le logarithme n'est pas adapté, la cible doit être positive ou nulle.
- Croire qu'elle punit pareil les deux sens : à écart égal, sous-estimer coûte davantage.

## À retenir

- Elle regarde des rapports plus que des écarts.
- Cible positive ou nulle.
