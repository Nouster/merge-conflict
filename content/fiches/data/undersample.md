---
mot: UNDERSAMPLE
titre: "Sous-échantillonnage"
niveau: 3
voir_aussi: [OVERSAMPLE, SMOTE, IMBALANCE]
docs:
  - titre: "imbalanced-learn – Under-sampling"
    url: https://imbalanced-learn.org/stable/under_sampling.html
defis:
  - affirmation: "Sous-échantillonner retire des exemples de la classe majoritaire."
    reponse: vrai
    explication: "Cela réduit le déséquilibre."
    phrase: "On retire des exemples de la classe majoritaire jusqu'à un ratio choisi."
  - affirmation: "Il faut sous-échantillonner avant de séparer train et test."
    reponse: faux
    explication: "Le test serait déformé."
    phrase: "Rééchantillonner avant la séparation : le test ne reflète plus la réalité, séparez d'abord."
---

## Définition

**Sous-échantillonner**, c'est **réduire la classe majoritaire pour rééquilibrer l'entraînement**. On retire des exemples de la classe majoritaire jusqu'à un ratio choisi.

## Analogie

Dans un débat, limiter le camp le plus nombreux pour entendre l'autre.

## En pratique

```python
from imblearn.under_sampling import RandomUnderSampler

def reduire(X_train, y_train):
    sampler = RandomUnderSampler(random_state=0)
    return sampler.fit_resample(X_train, y_train)  # train seul
```

## Pièges courants

- Rééchantillonner avant la séparation : le test ne reflète plus la réalité, séparez d'abord.
- Prendre les probabilités telles quelles : le ratio a changé, recalibrez-les.

## À retenir

- Moins de majorité.
- Seulement sur le train.
