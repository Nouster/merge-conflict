---
mot: YHAT
titre: "ŷ (y chapeau)"
niveau: 1
voir_aussi: [PREDICTION, RESIDUAL, TRUTH]
docs:
  - titre: "Google – Machine Learning Glossary : prediction"
    url: https://developers.google.com/machine-learning/glossary#prediction
defis:
  - affirmation: "Le chapeau indique une valeur estimée."
    reponse: vrai
    explication: "C'est la convention des statistiques."
    phrase: "Le chapeau marque une estimation."
  - affirmation: "ŷ est la valeur réellement observée."
    reponse: faux
    explication: "C'est la sortie du modèle."
    phrase: "Confondre la valeur prédite et la valeur observée : l'erreur se calcule entre les deux, il faut deux variables distinctes."
---

## Définition

**yhat désigne la valeur estimée par le modèle**, notée ŷ. La distinguer de y, la valeur observée, permet de mesurer l'erreur.

## Analogie

La météo annoncée et la météo réelle : l'une est une estimation, l'autre ce qui s'est passé.

## En pratique

```python
from sklearn.linear_model import LinearRegression

X = [[1], [2], [3]]
y = [2, 4, 6]
yhat = LinearRegression().fit(X, y).predict(X)  # les valeurs estimées
print(yhat)
```

## Pièges courants

- Confondre la valeur prédite et la valeur observée : l'erreur se calcule entre les deux, il faut deux variables distinctes.
- Prendre une estimation pour une certitude : elle a une marge d'erreur qu'il faut mesurer.

## À retenir

- Le chapeau marque une estimation.
- L'écart avec y est le résidu.
