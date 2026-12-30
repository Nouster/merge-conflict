---
mot: ICE
titre: "ICE (Individual Conditional Expectation)"
niveau: 2
voir_aussi: [EFFECT, GBM]
docs:
  - titre: "scikit-learn – Partial Dependence and ICE plots"
    url: https://scikit-learn.org/stable/modules/partial_dependence.html
defis:
  - affirmation: "La moyenne des courbes individuelles donne la dépendance partielle."
    reponse: vrai
    explication: "La PDP est la moyenne des courbes ICE."
    phrase: "Leur moyenne donne la dépendance partielle."
  - affirmation: "Ces courbes prouvent un effet causal dans le monde réel."
    reponse: faux
    explication: "Elles décrivent seulement le modèle."
    phrase: "Lire les courbes comme des effets causaux : elles décrivent le modèle, pas le monde."
---

## Définition

Une courbe **ICE** (Individual Conditional Expectation) trace, **pour chaque observation**, la prédiction quand on fait varier une variable en gardant les autres. Elle révèle des comportements que la moyenne efface.

## Analogie

Suivre la note de chaque élève selon ses heures de révision, au lieu de la seule moyenne de la classe.

## En pratique

```python
from sklearn.datasets import make_friedman1
from sklearn.ensemble import RandomForestRegressor
from sklearn.inspection import PartialDependenceDisplay

X, y = make_friedman1(n_samples=80, random_state=0)
model = RandomForestRegressor(random_state=0).fit(X, y)
PartialDependenceDisplay.from_estimator(model, X, [0], kind="individual")  # 1 courbe par ligne
```

## Pièges courants

- Lire les courbes comme des effets causaux : elles décrivent le modèle, pas le monde.
- Ignorer les variables corrélées : certains points simulés sont irréalistes, vérifier leur plausibilité.

## À retenir

- Une courbe par observation.
- Leur moyenne donne la dépendance partielle.
