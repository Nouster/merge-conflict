---
mot: LSE
titre: "Log-somme-exponentielle (LSE)"
niveau: 3
voir_aussi: [LOGIT, LOGLOSS, SOFTPLUS]
docs:
  - titre: "SciPy – logsumexp"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.special.logsumexp.html
defis:
  - affirmation: "La LSE est une approximation lisse du maximum."
    reponse: vrai
    explication: "Elle vaut au moins le maximum."
    phrase: "La LSE est un maximum adouci, toujours supérieur ou égal au plus grand élément."
  - affirmation: "On peut calculer exp(1000) puis en prendre le logarithme sans risque."
    reponse: faux
    explication: "L'exponentielle déborde en flottant."
    phrase: "Calculer les exponentielles directement : elles débordent, retranchez le maximum ou utilisez logsumexp."
---

## Définition

La **LSE** (log-somme-exponentielle) calcule **le logarithme d'une somme d'exponentielles**, de façon stable. La LSE est un maximum adouci, toujours supérieur ou égal au plus grand élément.

## Analogie

Mesurer des montagnes depuis le sommet le plus haut plutôt que depuis le centre de la Terre.

## En pratique

```python
import numpy as np
from scipy.special import logsumexp

z = np.array([1000.0, 1000.0])
print(logsumexp(z))       # stable
print(z - logsumexp(z))   # log-softmax
```

## Pièges courants

- Calculer les exponentielles directement : elles débordent, retranchez le maximum ou utilisez logsumexp.
- Prendre le log d'un softmax en deux temps : on obtient log(0), utilisez log_softmax.

## À retenir

- Stable grâce au maximum retiré.
- Au cœur du softmax.
