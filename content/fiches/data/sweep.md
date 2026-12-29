---
mot: SWEEP
titre: Sweep (balayage)
niveau: 2
voir_aussi: [TUNING, OPTUNA, PARAMETER]
docs:
  - titre: scikit-learn – Exhaustive grid search
    url: https://scikit-learn.org/stable/modules/grid_search.html
defis:
  - affirmation: "Un meilleur résultat au bord de la plage invite à l'élargir."
    reponse: vrai
    explication: "L'optimum est peut-être plus loin."
    phrase: "S'arrêter à une borne de la plage quand elle gagne : élargir le balayage."
  - affirmation: "Les essais d'un sweep restent comparables même si le code change entre eux."
    reponse: faux
    explication: "Il faut tout figer."
    phrase: "Changer le code entre deux essais : ils ne sont plus comparables, figer le code, les données et la graine."
---

## Définition

Un sweep **lance une série d'essais en faisant varier un ou plusieurs réglages**. C'est la campagne d'exécutions, alors que le tuning désigne le but : trouver le bon réglage.

## Analogie

Tourner la molette d'une radio d'un bout à l'autre pour repérer les stations.

## En pratique

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import cross_val_score
from sklearn.neighbors import KNeighborsClassifier

X, y = load_iris(return_X_y=True)
for k in [1, 5, 15, 45]:  # balayage de k
    score = cross_val_score(KNeighborsClassifier(k), X, y, cv=5).mean()
    print(k, round(score, 3))
```

## Pièges courants

- Changer le code entre deux essais : ils ne sont plus comparables, figer le code, les données et la graine.
- S'arrêter à une borne de la plage quand elle gagne : élargir le balayage.

## À retenir

- Un essai par combinaison.
- Noter chaque résultat.
