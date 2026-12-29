---
mot: PRECISION
titre: "Précision (métrique et format numérique)"
niveau: 3
voir_aussi: [PPV, MACRO, SCORER]
docs:
  - titre: "scikit-learn – precision_score"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_score.html
  - titre: "PyTorch – Automatic mixed precision"
    url: https://docs.pytorch.org/docs/stable/amp.html
defis:
  - affirmation: "La précision mesure la part de vrais positifs parmi les prédictions positives."
    reponse: vrai
    explication: "Elle part de ce que le modèle a annoncé."
    phrase: "En classification, la précision est **la part des alertes du modèle qui sont justes**."
  - affirmation: "La précision suffit à elle seule pour juger un modèle."
    reponse: faux
    explication: "Les oublis relèvent du rappel."
    phrase: "Juger un modèle sur la seule précision : la lire avec le rappel."
---

## Définition

En classification, la précision est **la part des alertes du modèle qui sont justes**. En calcul, le même mot désigne le nombre de bits des nombres (`float16`, `float32`).

## Analogie

Un détecteur de fumée : sur toutes ses sonneries, combien correspondaient à un vrai feu ?

## En pratique

```python
from sklearn.metrics import precision_score, recall_score

y_vrai = [1, 1, 1, 1, 0, 0]
y_pred = [1, 0, 0, 0, 0, 0]

print(precision_score(y_vrai, y_pred))  # 1.0 : sa seule alerte est juste
print(recall_score(y_vrai, y_pred))     # 0.25 : 3 cas sur 4 manqués
```

## Pièges courants

- Juger un modèle sur la seule précision : la lire avec le rappel.
- Passer en `float16` sans surveiller la perte : utiliser la précision mixte et vérifier les `NaN`.

## À retenir

- Justesse des alertes.
- Deux sens : métrique et format des nombres.
