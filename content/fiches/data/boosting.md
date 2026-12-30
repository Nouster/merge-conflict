---
mot: BOOSTING
titre: Boosting
niveau: 2
voir_aussi: [BAGGING, ADABOOST, XGBOOST]
docs:
  - titre: "scikit-learn – Ensembles: gradient boosting"
    url: https://scikit-learn.org/stable/modules/ensemble.html
defis:
  - affirmation: "Les modèles d'un boosting se construisent les uns après les autres."
    reponse: vrai
    explication: "Chacun dépend des erreurs précédentes."
    phrase: "Le boosting **additionne des modèles faibles entraînés l'un après l'autre, chacun ciblant les erreurs restantes**."
  - affirmation: "Ajouter des arbres à un boosting ne peut qu'améliorer la validation."
    reponse: faux
    explication: "Il peut finir par surapprendre."
    phrase: "Ajouter des arbres sans limite : l'erreur de validation peut remonter, utiliser l'arrêt précoce."
---

## Définition

Le boosting **additionne des modèles faibles entraînés l'un après l'autre, chacun ciblant les erreurs restantes**. Il réduit surtout le biais, alors que le bagging réduit surtout la variance.

## Analogie

Une copie relue plusieurs fois : chaque relecteur ne s'occupe que des fautes laissées par les précédents.

## En pratique

```python
from sklearn.datasets import make_regression
from sklearn.ensemble import GradientBoostingRegressor

X, y = make_regression(n_samples=200, n_features=5, random_state=0)
modele = GradientBoostingRegressor(
    n_estimators=100,    # arbres ajoutés en série
    learning_rate=0.1,   # part de chaque correction
    max_depth=2,         # arbres volontairement faibles
).fit(X, y)
print(modele.score(X, y))
```

## Pièges courants

- Ajouter des arbres sans limite : l'erreur de validation peut remonter, utiliser l'arrêt précoce.
- Le confondre avec le bagging : ici les modèles dépendent les uns des autres et se construisent en série.

## À retenir

- En série, chacun corrige le précédent.
- Surveiller le nombre d'itérations.
