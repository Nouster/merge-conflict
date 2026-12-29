---
mot: GBM
titre: "GBM (Gradient Boosting Machine)"
niveau: 2
voir_aussi: [XGBOOST, FOREST, ICE]
docs:
  - titre: "scikit-learn – Gradient-boosted trees"
    url: https://scikit-learn.org/stable/modules/ensemble.html
defis:
  - affirmation: "Les arbres sont construits l'un après l'autre."
    reponse: vrai
    explication: "Chacun dépend des précédents."
    phrase: "Arbres en série."
  - affirmation: "Ajouter des arbres améliore toujours les nouvelles données."
    reponse: faux
    explication: "Le surapprentissage finit par apparaître."
    phrase: "Ajouter des arbres sans limite : surveiller une validation et arrêter tôt."
---

## Définition

Un **GBM** construit un modèle **étape par étape** : chaque petit arbre apprend le **gradient négatif de la perte**, c'est-à-dire la correction à apporter. Une forêt aléatoire, elle, bâtit ses arbres indépendamment.

## Analogie

Retoucher un dessin par petites corrections successives, chacune visant les défauts restants.

## En pratique

```python
from sklearn.datasets import make_regression
from sklearn.ensemble import GradientBoostingRegressor

X, y = make_regression(n_samples=200, noise=10, random_state=0)
gbm = GradientBoostingRegressor(n_estimators=100, learning_rate=0.1,
                                max_depth=2, random_state=0)
gbm.fit(X, y)   # chaque arbre corrige les précédents
```

## Pièges courants

- Ajouter des arbres sans limite : surveiller une validation et arrêter tôt.
- Monter le taux d'apprentissage pour aller vite : le baisser et ajouter des arbres généralise souvent mieux.

## À retenir

- Arbres en série.
- Taux d'apprentissage et nombre d'arbres vont ensemble.
