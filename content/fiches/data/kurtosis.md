---
mot: KURTOSIS
titre: "Kurtosis"
niveau: 2
voir_aussi: [HIST, MAD]
docs:
  - titre: "SciPy – kurtosis"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.kurtosis.html
defis:
  - affirmation: "La kurtosis ne mesure pas l'asymétrie."
    reponse: vrai
    explication: "C'est la skewness."
    phrase: "L'asymétrie, elle, se mesure avec la skewness."
  - affirmation: "SciPy renvoie par défaut 3 pour une loi normale."
    reponse: faux
    explication: "Il renvoie l'excès, proche de 0."
    phrase: "Oublier la convention : SciPy et pandas donnent l'excès, qui vaut 0 et non 3 pour une loi normale."
---

## Définition

La kurtosis, moment d'ordre 4 normalisé, mesure surtout **le poids des queues d'une distribution**, donc la propension aux valeurs extrêmes. L'asymétrie, elle, se mesure avec la skewness.

## Analogie

Deux rivières au même niveau moyen : l'une déborde rarement mais violemment.

## En pratique

```python
import numpy as np
from scipy.stats import kurtosis

rng = np.random.default_rng(0)
print(kurtosis(rng.normal(size=100_000)))   # proche de 0 (excès)
print(kurtosis(rng.laplace(size=100_000)))  # proche de 3 : queues lourdes
```

## Pièges courants

- La lire comme la hauteur du pic : elle reflète d'abord les queues.
- Oublier la convention : SciPy et pandas donnent l'excès, qui vaut 0 et non 3 pour une loi normale.

## À retenir

- Queues lourdes, kurtosis élevée.
- Très sensible à quelques extrêmes.
