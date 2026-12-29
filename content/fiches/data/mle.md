---
mot: MLE
titre: "MLE (maximum de vraisemblance)"
niveau: 3
voir_aussi: [LOGLOSS, PARAMETER, FISHER]
docs:
  - titre: "SciPy – rv_continuous.fit"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.rv_continuous.fit.html
defis:
  - affirmation: "Le maximum de vraisemblance choisit les paramètres rendant les données les plus probables."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "L'estimation par maximum de vraisemblance **choisit les paramètres qui rendent les données observées les plus probables**."
  - affirmation: "Avec très peu de données, le maximum de vraisemblance reste prudent."
    reponse: faux
    explication: "Il colle à l'échantillon."
    phrase: "Lui faire confiance sur trois observations : il colle à l'échantillon, ajoutez un a priori ou une régularisation."
---

## Définition

L'estimation par maximum de vraisemblance **choisit les paramètres qui rendent les données observées les plus probables**. Minimiser la log loss d'un classifieur revient à l'appliquer.

## Analogie

Deviner le biais d'une pièce : sept faces sur dix lancers suggèrent 70 %.

## En pratique

```python
import numpy as np
from scipy import stats

x = np.array([4.0, 5.0, 6.0, 7.0])
mu, sigma = stats.norm.fit(x, method="MLE")
print(mu, sigma)  # moyenne, écart-type divisé par n
```

## Pièges courants

- Lui faire confiance sur trois observations : il colle à l'échantillon, ajoutez un a priori ou une régularisation.
- Ignorer un avertissement de convergence : l'estimation peut être fausse, vérifiez l'optimiseur.

## À retenir

- Rendre les données probables.
- Base de nombreuses fonctions de perte.
