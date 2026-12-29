---
mot: OLS
titre: "OLS (moindres carrés ordinaires)"
niveau: 1
voir_aussi: [SSE, RIDGE, SLOPE]
docs:
  - titre: "scikit-learn – Ordinary Least Squares"
    url: https://scikit-learn.org/stable/modules/linear_model.html#ordinary-least-squares
defis:
  - affirmation: "Une valeur aberrante peut fortement déplacer une droite OLS."
    reponse: vrai
    explication: "Son erreur est mise au carré."
    phrase: "au carré, elles tirent la droite"
  - affirmation: "OLS minimise la somme des erreurs sans les mettre au carré."
    reponse: faux
    explication: "Elle minimise les carrés."
    phrase: "**rend minimale la somme des carrés des erreurs**"
---

## Définition

Les moindres carrés ordinaires cherchent la droite qui **rend minimale la somme des carrés des erreurs**. C'est la régression linéaire de base.

## Analogie

Tendre un élastique entre des clous : la position d'équilibre contente au mieux tout le monde.

## En pratique

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression()          # ajustement par OLS
model.fit([[1], [2], [3]], [2, 4, 6])
print(model.coef_)
```

## Pièges courants

- Ignorer les valeurs aberrantes : au carré, elles tirent la droite, envisager une méthode robuste.
- Appliquer une droite à une relation courbe : tracer les données d'abord.

## À retenir

- Minimise les erreurs au carré.
- Sensible aux valeurs aberrantes.
