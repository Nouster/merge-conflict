---
mot: IID
titre: IID (indépendants et identiquement distribués)
niveau: 2
voir_aussi: [CLT, DISTRIBUTION, BACKTEST]
docs:
  - titre: "scikit-learn – Cross-validation: i.i.d. data"
    url: https://scikit-learn.org/stable/modules/cross_validation.html
defis:
  - affirmation: "Des mesures répétées d'un même patient ne sont pas indépendantes."
    reponse: vrai
    explication: "Elles se ressemblent entre elles."
    phrase: "Répartir les lignes d'un même patient entre train et test : elles sont liées, utiliser `GroupKFold`."
  - affirmation: "Des données IID peuvent changer de loi d'un tirage à l'autre."
    reponse: faux
    explication: "La loi est la même."
    phrase: "Des données IID sont **tirées de la même loi, sans que l'une renseigne sur les autres**."
---

## Définition

Des données IID sont **tirées de la même loi, sans que l'une renseigne sur les autres**. Beaucoup de méthodes le supposent, notamment la validation croisée avec mélange.

## Analogie

Des lancers d'un même dé : il ne change pas et ne se souvient de rien.

## En pratique

```python
import numpy as np
from sklearn.model_selection import TimeSeriesSplit

X = np.arange(10).reshape(-1, 1)  # mesures dans le temps : pas IID
for train, test in TimeSeriesSplit(n_splits=3).split(X):
    print(train.max(), "<", test.min())  # le passé prédit la suite
```

## Pièges courants

- Mélanger une série temporelle avant de la découper : le futur fuite, utiliser `TimeSeriesSplit`.
- Répartir les lignes d'un même patient entre train et test : elles sont liées, utiliser `GroupKFold`.

## À retenir

- Même loi et indépendance.
- Vérifier avant de mélanger.
