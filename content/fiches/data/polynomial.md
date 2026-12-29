---
mot: POLYNOMIAL
titre: "Caractéristiques polynomiales"
niveau: 3
voir_aussi: [DEGREE, OVERFIT, REGULARIZE]
docs:
  - titre: "scikit-learn – PolynomialFeatures"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.PolynomialFeatures.html
defis:
  - affirmation: "Des termes polynomiaux permettent à un modèle linéaire de suivre une courbe."
    reponse: vrai
    explication: "Le modèle reste linéaire en ses coefficients."
    phrase: "Des caractéristiques polynomiales **ajoutent puissances et produits des variables, pour qu'un modèle linéaire suive des courbes**."
  - affirmation: "Monter le degré améliore toujours la prédiction sur de nouvelles données."
    reponse: faux
    explication: "Le surapprentissage guette."
    phrase: "Monter le degré tant que l'erreur d'entraînement baisse : le modèle surapprend, choisissez le degré par validation croisée."
---

## Définition

Des caractéristiques polynomiales **ajoutent puissances et produits des variables, pour qu'un modèle linéaire suive des courbes**. Leur nombre croît vite avec le degré et le nombre de variables.

## Analogie

Ajouter des articulations à une règle : elle épouse mieux la courbe, puis se tortille.

## En pratique

```python
from sklearn.preprocessing import PolynomialFeatures

poly = PolynomialFeatures(degree=2)
Z = poly.fit_transform([[2, 3]])
print(poly.get_feature_names_out())  # 1, x0, x1, x0^2, x0 x1, x1^2
print(Z)
```

## Pièges courants

- Monter le degré tant que l'erreur d'entraînement baisse : le modèle surapprend, choisissez le degré par validation croisée.
- Ne pas mettre à l'échelle : les puissances explosent, normalisez les variables dans le même pipeline.

## À retenir

- Courbes avec un modèle linéaire.
- Degré bas et régularisation.
