---
mot: NPV
titre: "NPV (valeur prédictive négative)"
niveau: 2
voir_aussi: [SENSITIVITY, TNR, FDR]
docs:
  - titre: "scikit-learn – Precision, recall and F-measures"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html#precision-recall-f-measure-metrics
defis:
  - affirmation: "La NPV dépend de la fréquence des positifs."
    reponse: vrai
    explication: "La prévalence change la composition des « non »."
    phrase: "Reprendre la valeur d'une autre population : elle dépend de la fréquence des positifs."
  - affirmation: "La NPV a pour dénominateur les cas réellement négatifs."
    reponse: faux
    explication: "Elle divise par les réponses négatives."
    phrase: "Confondre avec la spécificité : la NPV divise par les réponses négatives, pas par les cas réellement négatifs."
---

## Définition

La NPV est la **part des prédictions négatives qui sont correctes** : VN / (VN + FN). Elle part de la réponse du modèle. La spécificité, elle, part des cas réellement négatifs.

## Analogie

Quand le détecteur de fumée reste muet, à quel point peut-on dormir tranquille ?

## En pratique

```python
from sklearn.metrics import precision_score

y_true = [0, 0, 0, 1, 1]
y_pred = [0, 0, 1, 0, 1]
# précision de la classe 0 = NPV
print(precision_score(y_true, y_pred, pos_label=0))  # 2 sur 3
```

## Pièges courants

- Confondre avec la spécificité : la NPV divise par les réponses négatives, pas par les cas réellement négatifs.
- Reprendre la valeur d'une autre population : elle dépend de la fréquence des positifs.

## À retenir

- Fiabilité d'un « non ».
- Dépend de la prévalence.
