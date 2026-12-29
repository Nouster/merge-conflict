---
mot: LOGLOSS
titre: "Log loss"
niveau: 1
voir_aussi: [BRIER, LOGIT]
docs:
  - titre: "scikit-learn – log_loss"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.log_loss.html
defis:
  - affirmation: "Pour la log loss, plus la valeur est grande, meilleur est le modèle."
    reponse: faux
    explication: "C'est une perte."
    phrase: "Lire une valeur haute comme un bon score : c'est une perte, plus bas vaut mieux."
  - affirmation: "Une erreur annoncée avec assurance coûte très cher en log loss."
    reponse: vrai
    explication: "La pénalité croît sans limite."
    phrase: "Évalue la confiance annoncée."
---

## Définition

La **log loss** juge des **probabilités, pas seulement des réponses**. Plus un modèle annonce avec assurance une chose fausse, plus la pénalité grimpe.

## Analogie

Un parieur qui mise tout sur le mauvais cheval perd bien plus que celui qui hésitait.

## En pratique

```python
from sklearn.metrics import log_loss

reel = [1, 0]
print(log_loss(reel, [0.9, 0.1]))  # sûr et juste : petite perte
print(log_loss(reel, [0.1, 0.9]))  # sûr et faux : grosse perte
```

## Pièges courants

- Lui passer des classes 0 ou 1 : lui donner les probabilités de `predict_proba`.
- Lire une valeur haute comme un bon score : c'est une perte, plus bas vaut mieux.

## À retenir

- Évalue la confiance annoncée.
- Plus petit est meilleur.
