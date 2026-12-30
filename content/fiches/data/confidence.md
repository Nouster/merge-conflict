---
mot: CONFIDENCE
titre: "Intervalle de confiance"
niveau: 2
voir_aussi: [SAMPLE, STD]
docs:
  - titre: "SciPy – bootstrap"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html
defis:
  - affirmation: "Un échantillon biaisé peut donner un intervalle étroit mais faux."
    reponse: vrai
    explication: "La précision ne corrige pas le biais."
    phrase: "Espérer qu'un grand échantillon efface un biais : la fourchette se resserre, mais autour d'une mauvaise valeur."
  - affirmation: "Un intervalle à 95 % sur la moyenne contient 95 % des individus."
    reponse: faux
    explication: "Il porte sur la moyenne."
    phrase: "Croire que 95 % des individus tombent dans la fourchette : elle concerne la moyenne, pas les observations."
---

## Définition

Un **confidence interval** donne **une fourchette plausible pour une grandeur estimée**, comme une moyenne. Il porte sur l'estimation, pas sur la dispersion des individus.

## Analogie

Un filet lancé vers un poisson invisible : la méthode l'attrape le plus souvent, pas à chaque fois.

## En pratique

```python
import numpy as np
from scipy import stats

x = np.array([4.1, 5.0, 4.7, 5.3, 4.9, 4.4])
low, high = stats.t.interval(0.95, len(x) - 1,
                             loc=x.mean(), scale=stats.sem(x))
print(low, high)  # fourchette autour de la moyenne
```

## Pièges courants

- Croire que 95 % des individus tombent dans la fourchette : elle concerne la moyenne, pas les observations.
- Espérer qu'un grand échantillon efface un biais : la fourchette se resserre, mais autour d'une mauvaise valeur.

## À retenir

- Fourchette autour d'une estimation.
- Plus de données, fourchette plus étroite.
- Le biais, lui, reste.
