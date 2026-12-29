---
mot: RIDGE
titre: "Régression Ridge"
niveau: 1
voir_aussi: [LASSO, LAMBDA, ELASTIC]
docs:
  - titre: "scikit-learn – Linear Models"
    url: https://scikit-learn.org/stable/modules/linear_model.html
defis:
  - affirmation: "Augmenter `alpha` rétrécit davantage les coefficients de Ridge."
    reponse: vrai
    explication: "La pénalité pèse plus lourd."
    phrase: "Plus `alpha` est grand, plus les coefficients sont petits."
  - affirmation: "Ridge met à zéro les coefficients inutiles."
    reponse: faux
    explication: "Ce rôle revient à Lasso."
    phrase: "Attendre que Ridge supprime des variables : c'est Lasso qui met des coefficients à zéro."
---

## Définition

La régression Ridge est **une régression linéaire qui pénalise le carré des coefficients**. Elle les rétrécit pour stabiliser le modèle, surtout quand des variables sont corrélées.

## Analogie

Des élastiques qui retiennent les curseurs d'une console de mixage : ils bougent, mais sans aller aux extrêmes.

## En pratique

```python
from sklearn.linear_model import Ridge

X = [[1, 1], [2, 2.1], [3, 2.9]]   # variables presque jumelles
model = Ridge(alpha=1.0).fit(X, [2, 4, 6])  # alpha : force du frein
print(model.coef_)
```

## Pièges courants

- Oublier de mettre les variables à la même échelle : la pénalité les traiterait inégalement.
- Attendre que Ridge supprime des variables : c'est Lasso qui met des coefficients à zéro.

## À retenir

- Ridge = pénalité L2.
- Plus `alpha` est grand, plus les coefficients sont petits.
