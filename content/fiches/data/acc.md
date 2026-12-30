---
mot: ACC
titre: "ACC (accuracy)"
niveau: 2
voir_aussi: [SENSITIVITY, NPV, VALIDATION]
docs:
  - titre: "scikit-learn – accuracy_score"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.accuracy_score.html
defis:
  - affirmation: "Un modèle inutile peut avoir une accuracy élevée."
    reponse: vrai
    explication: "Il suit la classe majoritaire."
    phrase: "Simple à expliquer, elle devient trompeuse quand une classe est rare, car elle se laisse gagner par la classe majoritaire."
  - affirmation: "L'accuracy ne compte que les positifs retrouvés."
    reponse: faux
    explication: "Elle compte toutes les prédictions justes."
    phrase: "ACC abrège *accuracy* : **la part des prédictions justes sur l'ensemble**."
---

## Définition

ACC abrège *accuracy* : **la part des prédictions justes sur l'ensemble**. Simple à expliquer, elle devient trompeuse quand une classe est rare, car elle se laisse gagner par la classe majoritaire.

## Analogie

Un vigile qui laisse entrer tout le monde a presque toujours raison, sauf le jour qui compte.

## En pratique

```python
from sklearn.metrics import accuracy_score

y_true = [0] * 9 + [1]
y_pred = [0] * 10              # ne détecte jamais rien
print(accuracy_score(y_true, y_pred))  # 0.9 quand même
```

## Pièges courants

- Juger un détecteur de cas rares sur ce seul score : regarder aussi le rappel et la précision.
- Comparer deux scores sans connaître la proportion des classes : commencer par le score d'un modèle naïf.

## À retenir

- Justes / total.
- Classes déséquilibrées : méfiance.
