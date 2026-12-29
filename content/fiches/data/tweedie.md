---
mot: TWEEDIE
titre: "Loi de Tweedie"
niveau: 1
voir_aussi: [POISSON, GAMMA, NORMAL]
docs:
  - titre: "scikit-learn – TweedieRegressor"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.TweedieRegressor.html
defis:
  - affirmation: "Avec power entre 1 et 2, la cible peut mêler zéros et montants."
    reponse: vrai
    explication: "C'est l'usage en assurance."
    phrase: "Entre 1 et 2 : zéros et montants positifs."
  - affirmation: "Toutes les puissances acceptent une cible négative."
    reponse: faux
    explication: "À partir de 1, une cible négative est refusée."
    phrase: "Lui donner une cible négative avec une puissance d'au moins 1 : ces lois la refusent, il faut une puissance de 0."
---

## Définition

Les **lois de Tweedie forment une famille réglée par un paramètre de puissance**, qui inclut la normale, Poisson et gamma. Entre 1 et 2, elle accepte beaucoup de zéros et des montants positifs.

## Analogie

Les remboursements d'une assurance : souvent rien, parfois une somme, de temps en temps une très grosse.

## En pratique

```python
from sklearn.linear_model import TweedieRegressor

X = [[1], [2], [3], [4]]
y = [0.0, 0.0, 3.5, 12.0]  # des zéros et des montants
modele = TweedieRegressor(power=1.5, link="log").fit(X, y)
print(modele.predict(X))
```

## Pièges courants

- Choisir la puissance au hasard : 0 correspond à la normale, 1 à Poisson et 2 à gamma, selon la nature de la cible.
- Lui donner une cible négative avec une puissance d'au moins 1 : ces lois la refusent, il faut une puissance de 0.

## À retenir

- Un paramètre power choisit la loi.
- Entre 1 et 2 : zéros et montants positifs.
