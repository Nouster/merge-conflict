---
mot: DEGREE
titre: "Degré d'un polynôme"
niveau: 1
voir_aussi: [OVERFIT, SPLINE, UNDERFIT]
docs:
  - titre: "scikit-learn – PolynomialFeatures"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.PolynomialFeatures.html
defis:
  - affirmation: "Un degré plus élevé rend la courbe plus souple."
    reponse: vrai
    explication: "Elle dispose de plus de termes pour se plier."
    phrase: "Degré élevé, courbe plus souple."
  - affirmation: "Le meilleur degré est celui qui annule l'erreur d'apprentissage."
    reponse: faux
    explication: "Il mène au surapprentissage."
    phrase: "Augmenter le degré jusqu'à l'erreur nulle : le modèle mémorise, il faut choisir sur des données de validation."
---

## Définition

Le **degree est la plus grande puissance d'un polynôme**. Plus il est élevé, plus la courbe peut se tordre, au risque de suivre le bruit.

## Analogie

Une règle droite contre un fil de fer souple : le fil épouse tous les points, y compris les erreurs de mesure.

## En pratique

```python
from sklearn.preprocessing import PolynomialFeatures

X = [[2]]
poly = PolynomialFeatures(degree=3)
print(poly.fit_transform(X))  # 1, 2, 4, 8
```

## Pièges courants

- Augmenter le degré jusqu'à l'erreur nulle : le modèle mémorise, il faut choisir sur des données de validation.
- Faire confiance à la courbe hors des données : un haut degré s'emballe, il faut se méfier de toute extrapolation.

## À retenir

- Degré élevé, courbe plus souple.
- Trop souple, elle apprend le bruit.
