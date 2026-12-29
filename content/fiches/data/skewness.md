---
mot: SKEWNESS
titre: "Skewness (asymétrie)"
niveau: 3
voir_aussi: [KURTOSIS, QUARTILE, YEOJOHNSON]
docs:
  - titre: "SciPy – skew"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.skew.html
defis:
  - affirmation: "Une skewness positive indique une longue queue vers les grandes valeurs."
    reponse: vrai
    explication: "C'est la convention de signe."
    phrase: "Positive : queue à droite."
  - affirmation: "La moyenne seule décrit bien des latences très asymétriques."
    reponse: faux
    explication: "La queue reste invisible."
    phrase: "Résumer des latences par leur moyenne : suivre aussi la médiane et les centiles élevés."
---

## Définition

La **skewness** mesure **l'asymétrie d'une distribution**. Positive, la longue queue est à droite ; négative, à gauche. Elle aide à décider d'une transformation ou d'une métrique plus robuste.

## Analogie

Les salaires d'une entreprise : beaucoup de montants modestes et quelques très élevés étirent la droite.

## En pratique

```python
import numpy as np
from scipy import stats

x = np.random.default_rng(0).lognormal(size=10_000)

print(stats.skew(x) > 1)                   # True : queue à droite
print(np.mean(x) > np.median(x))           # True
print(abs(stats.skew(np.log(x))) < 0.1)    # True après le log
```

## Pièges courants

- Résumer des latences par leur moyenne : suivre aussi la médiane et les centiles élevés.
- Appliquer un logarithme à des valeurs nulles ou négatives : utiliser `log1p` ou Yeo-Johnson selon les données.

## À retenir

- Positive : queue à droite.
- Proche de 0 : à peu près symétrique.
- Le log réduit souvent une asymétrie positive.
