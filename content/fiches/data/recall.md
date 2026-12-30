---
mot: RECALL
titre: "Recall (rappel)"
niveau: 1
voir_aussi: [FNR, TPR, CONFUSION]
docs:
  - titre: "scikit-learn – recall_score"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.recall_score.html
defis:
  - affirmation: "Prédire « positif » pour tout le monde donne un rappel de 1."
    reponse: vrai
    explication: "Aucun positif n'est manqué."
    phrase: "tout prédire positif donne 1"
  - affirmation: "Le rappel mesure la part des alertes qui étaient justes."
    reponse: faux
    explication: "C'est la précision."
    phrase: "le rappel part des cas réels, la précision part des alertes"
---

## Définition

Le rappel est la **part des positifs réels que le modèle a retrouvés** : VP / (VP + FN). Il compte quand manquer un cas coûte cher.

## Analogie

Un filet de pêche : quelle part des poissons présents a-t-il remontée ?

## En pratique

```python
from sklearn.metrics import recall_score

y_true = [1, 1, 1, 0]
y_pred = [1, 0, 1, 0]
print(recall_score(y_true, y_pred))  # 2 positifs sur 3
```

## Pièges courants

- Regarder le rappel seul : tout prédire positif donne 1, il faut aussi la précision.
- Confondre rappel et précision : le rappel part des cas réels, la précision part des alertes.

## À retenir

- Rappel : combien de vrais cas retrouvés.
- Se lit avec la précision.
