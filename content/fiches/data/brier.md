---
mot: BRIER
titre: "Score de Brier"
niveau: 1
voir_aussi: [LOGLOSS, METRIC]
docs:
  - titre: "scikit-learn – Metrics and scoring"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html
defis:
  - affirmation: "Un score de Brier de 0 est parfait."
    reponse: vrai
    explication: "Les probabilités collent aux résultats."
    phrase: "0 est parfait."
  - affirmation: "On calcule ce score à partir des seules classes prédites."
    reponse: faux
    explication: "Il faut les probabilités."
    phrase: "Lui donner des classes prédites : il attend des probabilités."
---

## Définition

Le score de Brier est **la moyenne des carrés des écarts entre probabilités annoncées et résultats 0 ou 1**. Plus il est bas, mieux c'est.

## Analogie

Noter un présentateur météo : annoncer 90 % de pluie un jour sec coûte très cher.

## En pratique

```python
from sklearn.metrics import brier_score_loss

y_true = [1, 0, 1]
y_proba = [0.9, 0.2, 0.6]  # des probabilités, pas des classes
print(brier_score_loss(y_true, y_proba))
```

## Pièges courants

- Lui donner des classes prédites : il attend des probabilités.
- Juger un score bas sans référence : sur un événement rare, prédire sa fréquence donne déjà peu.

## À retenir

- 0 est parfait.
- Il juge des probabilités.
