---
mot: LOO
titre: "LOO (leave-one-out)"
niveau: 3
voir_aussi: [KFOLD, LPO, VALIDATION]
docs:
  - titre: "scikit-learn – Cross-validation"
    url: https://scikit-learn.org/stable/modules/cross_validation.html
defis:
  - affirmation: "Sur 1000 exemples, le leave-one-out entraîne 1000 modèles."
    reponse: vrai
    explication: "Un par exemple écarté."
    phrase: "n exemples, n entraînements."
  - affirmation: "Le leave-one-out est le choix le plus économique sur un grand jeu."
    reponse: faux
    explication: "Son coût croît avec le nombre d'exemples."
    phrase: "L'utiliser sur un grand jeu : préférer 5 ou 10 plis, bien moins coûteux."
---

## Définition

Le **leave-one-out** **entraîne sur tous les exemples sauf un, et teste sur celui-là**, à tour de rôle. Il exploite bien les petits jeux, mais demande autant d'entraînements que d'exemples.

## Analogie

Une troupe où chacun passe à son tour l'audition pendant que tous les autres répètent.

## En pratique

```python
import numpy as np
from sklearn.model_selection import LeaveOneOut

X = np.arange(5).reshape(-1, 1)
loo = LeaveOneOut()

print(loo.get_n_splits(X))              # 5 : un par exemple
for train, test in loo.split(X):
    print(len(train), len(test))        # 4 1
```

## Pièges courants

- L'utiliser sur un grand jeu : préférer 5 ou 10 plis, bien moins coûteux.
- Retirer une seule ligne quand un patient en a plusieurs : retirer le groupe entier.

## À retenir

- n exemples, n entraînements.
- Chaque test contient un seul exemple.
- Attention aux données groupées.
