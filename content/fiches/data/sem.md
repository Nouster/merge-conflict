---
mot: SEM
titre: SEM (erreur type de la moyenne)
niveau: 2
voir_aussi: [STD, CONFIDENCE, SAMPLE]
docs:
  - titre: SciPy – scipy.stats.sem
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.sem.html
defis:
  - affirmation: "La SEM diminue quand l'échantillon grandit."
    reponse: vrai
    explication: "La division par √n l'explique."
    phrase: "Elle vaut s / √n, alors que l'écart-type s décrit la dispersion des individus."
  - affirmation: "La SEM décrit mieux la dispersion des individus que l'écart-type."
    reponse: faux
    explication: "C'est le rôle de l'écart-type."
    phrase: "Afficher la SEM pour montrer la dispersion : elle est plus petite, afficher l'écart-type."
---

## Définition

La SEM estime **de combien la moyenne d'un échantillon varierait d'un tirage à l'autre**. Elle vaut s / √n, alors que l'écart-type s décrit la dispersion des individus.

## Analogie

Peser un sac de pommes : les pommes restent inégales, mais la moyenne se précise avec leur nombre.

## En pratique

```python
import numpy as np
from scipy import stats

x = np.array([10.0, 12.0, 9.0, 11.0, 13.0])
print(x.std(ddof=1))  # dispersion des valeurs
print(stats.sem(x))   # incertitude sur la moyenne
```

## Pièges courants

- Afficher la SEM pour montrer la dispersion : elle est plus petite, afficher l'écart-type.
- Ne pas dire ce que valent les barres d'erreur : toujours préciser écart-type, SEM ou intervalle.

## À retenir

- SEM = s / √n.
- Elle diminue quand n grandit.
