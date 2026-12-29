---
mot: TNR
titre: TNR (spécificité)
niveau: 2
voir_aussi: [TPR, FPR, RECALL]
docs:
  - titre: scikit-learn – Metrics and scoring
    url: https://scikit-learn.org/stable/modules/model_evaluation.html
defis:
  - affirmation: "Un modèle qui répond toujours « négatif » a un TNR de 1."
    reponse: vrai
    explication: "Aucun négatif n'est manqué."
    phrase: "Le regarder seul : répondre toujours « négatif » le porte à 1, le lire avec le rappel."
  - affirmation: "Le TNR mesure la part des positifs retrouvés."
    reponse: faux
    explication: "Il porte sur les négatifs."
    phrase: "Le TNR est **la part des négatifs réels que le modèle classe bien négatifs**, soit TN / (TN + FP)."
---

## Définition

Le TNR est **la part des négatifs réels que le modèle classe bien négatifs**, soit TN / (TN + FP). Le rappel mesure la même chose du côté des positifs.

## Analogie

Un portique d'aéroport : combien de voyageurs sans métal passent sans sonner.

## En pratique

```python
from sklearn.metrics import recall_score

y_vrai = [0, 0, 0, 0, 1, 1]
y_pred = [0, 0, 0, 1, 1, 0]
print(recall_score(y_vrai, y_pred, pos_label=0))  # TNR = 0.75
```

## Pièges courants

- Le confondre avec la précision négative : elle divise par les prédictions négatives, lui par les négatifs réels.
- Le regarder seul : répondre toujours « négatif » le porte à 1, le lire avec le rappel.

## À retenir

- Spécificité = TNR.
- TNR = 1 − FPR.
