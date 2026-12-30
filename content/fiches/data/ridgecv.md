---
mot: RIDGECV
titre: "RidgeCV"
niveau: 1
voir_aussi: [RIDGE, LAMBDA, TUNE]
docs:
  - titre: "scikit-learn – RidgeCV"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.RidgeCV.html
defis:
  - affirmation: "RidgeCV choisit alpha parmi les valeurs proposées."
    reponse: vrai
    explication: "Il les compare par validation croisée."
    phrase: "Ridge avec alpha choisi automatiquement."
  - affirmation: "Avec RidgeCV, un jeu de test devient inutile."
    reponse: faux
    explication: "La sélection ne remplace pas l'évaluation finale."
    phrase: "Présenter le score de sélection comme le score final : il faut un jeu de test resté à l'écart."
---

## Définition

**RidgeCV est une régression ridge qui choisit seule la force de sa pénalité** par validation croisée. Elle évite d'essayer les valeurs d'alpha à la main.

## Analogie

Goûter la sauce avec plusieurs dosages de sel et garder celui qui plaît à des goûteurs qui n'ont pas cuisiné.

## En pratique

```python
from sklearn.linear_model import RidgeCV

X = [[1], [2], [3], [4], [5]]
y = [2.1, 3.9, 6.2, 7.8, 10.1]
modele = RidgeCV(alphas=[0.1, 1.0, 10.0]).fit(X, y)
print(modele.alpha_)  # la pénalité retenue
```

## Pièges courants

- Ne proposer que des valeurs voisines : le meilleur alpha peut être ailleurs, il faut couvrir plusieurs ordres de grandeur.
- Présenter le score de sélection comme le score final : il faut un jeu de test resté à l'écart.

## À retenir

- Ridge avec alpha choisi automatiquement.
- La valeur retenue est dans alpha_.
