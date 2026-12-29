---
mot: DRIFT
titre: "Drift (dérive)"
niveau: 3
voir_aussi: [MONITOR, RETRAIN, ALERT]
docs:
  - titre: "Google – Monitoring pipelines"
    url: https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring
defis:
  - affirmation: "Un modèle inchangé peut perdre en qualité avec le temps."
    reponse: vrai
    explication: "Les données réelles évoluent."
    phrase: "La **dérive** est **l'écart qui se creuse entre les données vues à l'entraînement et le monde réel**."
  - affirmation: "Des entrées stables prouvent qu'il n'y a aucune dérive."
    reponse: faux
    explication: "La relation entrées-cible peut changer seule."
    phrase: "Ne surveiller que les entrées : le lien avec la cible peut changer sans que leur distribution bouge."
---

## Définition

La **dérive** est **l'écart qui se creuse entre les données vues à l'entraînement et le monde réel**. Elle touche les entrées (data drift) ou le lien entre entrées et cible (concept drift).

## Analogie

Une carte routière de dix ans : elle était juste, mais les routes ont changé sans la prévenir.

## En pratique

```python
import numpy as np
from scipy.stats import ks_2samp

rng = np.random.default_rng(0)
train = rng.normal(40, 5, 1000)
live = rng.normal(45, 5, 1000)     # la population a vieilli

res = ks_2samp(train, live)        # compare les deux distributions
print(res.statistic > 0.2)         # True
```

## Pièges courants

- Réentraîner à chaque alerte : vérifier d'abord un bug de pipeline et l'effet réel sur la performance.
- Ne surveiller que les entrées : le lien avec la cible peut changer sans que leur distribution bouge.

## À retenir

- Comparer la production à une référence.
- Data drift et concept drift sont distincts.
- Une alerte appelle un diagnostic.
