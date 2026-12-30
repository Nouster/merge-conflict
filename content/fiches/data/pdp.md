---
mot: PDP
titre: "Partial Dependence Plot"
niveau: 2
voir_aussi: [MARGINAL, WRAPPER]
docs:
  - titre: "scikit-learn – Partial dependence"
    url: https://scikit-learn.org/stable/modules/partial_dependence.html
defis:
  - affirmation: "La courbe ICE détaille l'effet individu par individu, pas seulement en moyenne."
    reponse: vrai
    explication: "Le PDP, lui, fait la moyenne."
    phrase: "La courbe ICE trace au contraire une ligne par individu."
  - affirmation: "Un PDP prouve qu'une variable cause le résultat."
    reponse: faux
    explication: "Il décrit seulement le modèle."
    phrase: "Lire la courbe comme une causalité : elle décrit le modèle, pas le monde réel."
---

## Définition

Un **PDP** (Partial Dependence Plot) montre **l'effet moyen d'une variable sur les prédictions** d'un modèle. La courbe ICE trace au contraire une ligne par individu.

## Analogie

Régler un seul curseur d'une table de mixage et noter l'effet moyen sur tous les morceaux.

## En pratique

```python
from sklearn.datasets import make_regression
from sklearn.ensemble import RandomForestRegressor
from sklearn.inspection import partial_dependence

X, y = make_regression(n_samples=200, n_features=3, random_state=0)
model = RandomForestRegressor(random_state=0).fit(X, y)
pd_res = partial_dependence(model, X, features=[0])  # moyenne sur les lignes
print(pd_res["average"].shape)
```

## Pièges courants

- Lire la courbe comme une causalité : elle décrit le modèle, pas le monde réel.
- L'utiliser sans regarder les corrélations : la méthode évalue des combinaisons parfois impossibles.

## À retenir

- Effet moyen d'une variable.
- ICE détaille individu par individu.
