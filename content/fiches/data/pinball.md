---
mot: PINBALL
titre: "Pinball loss"
niveau: 1
voir_aussi: [MAE, PREDICTION]
docs:
  - titre: "scikit-learn – Pinball loss"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html#pinball-loss
defis:
  - affirmation: "La pinball loss peut pénaliser davantage une sous-estimation."
    reponse: vrai
    explication: "Cela dépend de `alpha`."
    phrase: "en pénalisant différemment le trop haut et le trop bas"
  - affirmation: "Une prédiction au quantile 0.9 n'est jamais dépassée."
    reponse: faux
    explication: "Environ 1 fois sur 10."
    phrase: "environ 1 cas sur 10 doit le dépasser"
---

## Définition

La pinball loss évalue une **prédiction de quantile** en pénalisant différemment le trop haut et le trop bas. Elle permet par exemple de viser un délai tenu 9 fois sur 10.

## Analogie

Arriver en retard au train coûte plus cher qu'arriver trop tôt : on vise large.

## En pratique

```python
from sklearn.metrics import mean_pinball_loss

y_true = [10, 20]
y_pred = [12, 17]
print(mean_pinball_loss(y_true, y_pred, alpha=0.9))  # quantile 90 %
```

## Pièges courants

- Laisser `alpha` à 0.5 en visant un quantile élevé : donner le quantile voulu.
- Lire un quantile 0.9 comme une certitude : environ 1 cas sur 10 doit le dépasser.

## À retenir

- Perte asymétrique.
- Sert à la régression quantile.
