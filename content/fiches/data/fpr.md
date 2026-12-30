---
mot: FPR
titre: "FPR, taux de faux positifs"
niveau: 1
voir_aussi: [TPR, FNR, CONFUSION]
docs:
  - titre: "scikit-learn – Metrics and scoring"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html
defis:
  - affirmation: "Le FPR forme l'axe horizontal de la courbe ROC."
    reponse: vrai
    explication: "L'axe vertical est le taux de vrais positifs."
    phrase: "C'est l'axe horizontal de la courbe ROC."
  - affirmation: "Un FPR nul prouve que le modèle est excellent."
    reponse: faux
    explication: "Il peut ne rien détecter."
    phrase: "Juger le FPR seul : un modèle qui ne signale jamais rien a un FPR nul."
---

## Définition

Le FPR est **la part des cas réellement négatifs signalés à tort comme positifs**. On le calcule en divisant FP par la somme FP + TN.

## Analogie

Parmi les voyageurs sans rien d'interdit, la proportion que le portique fait quand même sonner.

## En pratique

```python
fp, tn = 5, 95
fpr = fp / (fp + tn)  # seuls les cas réellement négatifs comptent
print(fpr)
```

## Pièges courants

- Diviser par le nombre d'alertes : ce serait la part de fausses découvertes, pas le FPR.
- Juger le FPR seul : un modèle qui ne signale jamais rien a un FPR nul.

## À retenir

- FPR = FP / (FP + TN).
- C'est l'axe horizontal de la courbe ROC.
