---
mot: MLR
titre: "MLR (régression linéaire multiple)"
niveau: 1
voir_aussi: [SLOPE, OLS, RIDGE]
docs:
  - titre: "scikit-learn – LinearRegression"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html
defis:
  - affirmation: "Chaque variable d'entrée a son propre coefficient."
    reponse: vrai
    explication: "Le modèle les additionne après pondération."
    phrase: "Plusieurs entrées, une cible."
  - affirmation: "Des variables très corrélées rendent les coefficients plus fiables."
    reponse: faux
    explication: "Ils deviennent instables."
    phrase: "Garder deux variables presque identiques : les coefficients deviennent instables, il faut en retirer une ou régulariser."
---

## Définition

La **régression linéaire multiple estime une cible à partir de plusieurs variables à la fois**. Chaque coefficient dit comment la cible varie avec une variable quand les autres restent fixes.

## Analogie

Une recette de prix : tant par mètre carré, tant par chambre, plus une base.

## En pratique

```python
from sklearn.linear_model import LinearRegression

X = [[30, 1], [50, 3], [70, 2], [90, 4]]  # deux variables d'entrée
y = [100, 170, 220, 290]
modele = LinearRegression().fit(X, y)
print(modele.intercept_, modele.coef_)  # un coefficient par variable
```

## Pièges courants

- Garder deux variables presque identiques : les coefficients deviennent instables, il faut en retirer une ou régulariser.
- Croire qu'elle ne trace que des droites sur les données brutes : des variables transformées permettent des courbes.

## À retenir

- Plusieurs entrées, une cible.
- Attention aux variables corrélées entre elles.
