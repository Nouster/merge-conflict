---
mot: BETA
titre: "Coefficient bêta"
niveau: 1
voir_aussi: [ELASTIC, SHRINKAGE, FBETA]
docs:
  - titre: "scikit-learn – LinearRegression"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html
defis:
  - affirmation: "Le plus grand bêta désigne toujours la variable la plus importante."
    reponse: faux
    explication: "Cela dépend des unités."
    phrase: "Comparer des bêta d'unités différentes : standardiser d'abord les variables."
  - affirmation: "Un coefficient bêta indique l'effet d'une unité de plus sur la prédiction."
    reponse: vrai
    explication: "À autres variables fixes."
    phrase: "y = β0 + β1·x."
---

## Définition

Les **bêta** (β) sont les **coefficients d'une régression linéaire**. Chacun dit de combien la prédiction bouge quand sa variable augmente d'une unité, les autres restant fixes.

## Analogie

Les curseurs d'une table de mixage : chacun dose une piste.

## En pratique

```python
from sklearn.linear_model import LinearRegression

X, y = [[1], [2], [3]], [5, 7, 9]
m = LinearRegression().fit(X, y)
print(m.intercept_, m.coef_)   # β0 = 3, β1 = 2
```

## Pièges courants

- Comparer des bêta d'unités différentes : standardiser d'abord les variables.
- Y lire une cause : un coefficient décrit une association.

## À retenir

- y = β0 + β1·x.
- Le signe donne le sens de l'effet.
