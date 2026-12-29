---
mot: MSE
titre: "MSE (erreur quadratique moyenne)"
niveau: 2
voir_aussi: [MAE, SSE]
docs:
  - titre: "scikit-learn – Mean squared error"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html
defis:
  - affirmation: "Une seule grosse erreur peut dominer ce score."
    reponse: vrai
    explication: "Le carré amplifie les grands écarts."
    phrase: "Sensible aux grosses erreurs."
  - affirmation: "Ce score s'exprime dans la même unité que la cible."
    reponse: faux
    explication: "L'unité est au carré."
    phrase: "L'unité obtenue est celle de la cible au carré."
---

## Définition

La **MSE** (mean squared error) est la **moyenne des erreurs élevées au carré**. Les grandes erreurs pèsent beaucoup plus que dans la MAE.

## Analogie

Une amende qui grimpe au carré de l'excès de vitesse : un gros écart coûte bien plus que plusieurs petits.

## En pratique

```python
from sklearn.metrics import mean_absolute_error, mean_squared_error

y = [10, 10, 10, 10]
p = [10, 10, 10, 18]
mean_squared_error(y, p)    # 16.0 : le gros écart domine
mean_absolute_error(y, p)   # 2.0
```

## Pièges courants

- Comparer une MSE entre deux cibles d'unités différentes : utiliser une mesure relative comme R².
- Ignorer les valeurs aberrantes : les examiner, elles peuvent dominer le score.

## À retenir

- Moyenne des carrés.
- Sensible aux grosses erreurs.
- L'unité obtenue est celle de la cible au carré.
