---
mot: TRIM
titre: "Moyenne tronquée (trimming)"
niveau: 2
voir_aussi: [MAD, KURTOSIS]
docs:
  - titre: "SciPy – trim_mean"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.trim_mean.html
defis:
  - affirmation: "La winsorisation conserve le nombre de valeurs, contrairement au trimming."
    reponse: vrai
    explication: "Elle remplace au lieu de retirer."
    phrase: "La winsorisation, elle, les garde en les ramenant au seuil."
  - affirmation: "Avec trim_mean, 0.1 retire 10 % des valeurs au total."
    reponse: faux
    explication: "10 % de chaque côté, soit 20 %."
    phrase: "Lire `0.1` comme 10 % au total : la proportion s'applique à chaque extrémité."
---

## Définition

Le trimming **retire une part fixée des valeurs les plus basses et les plus hautes** avant de calculer. La winsorisation, elle, les garde en les ramenant au seuil.

## Analogie

Un jury qui jette la meilleure et la pire note avant de faire le total.

## En pratique

```python
import numpy as np
from scipy.stats import trim_mean

x = [1, 4, 5, 5, 6, 6, 7, 7, 8, 200]
print(np.mean(x))         # tirée par 200
print(trim_mean(x, 0.1))  # 10 % retirés à chaque bout
```

## Pièges courants

- Lire `0.1` comme 10 % au total : la proportion s'applique à chaque extrémité.
- Supprimer des valeurs gênantes sans règle : fixer la proportion à l'avance et la signaler.

## À retenir

- Trimming retire, winsorisation plafonne.
- Résiste mieux aux extrêmes que la moyenne.
