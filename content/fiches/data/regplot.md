---
mot: REGPLOT
titre: Regplot
niveau: 2
voir_aussi: [SCATTERPLOT, RESIDUALS, JOINTPLOT]
docs:
  - titre: seaborn – regplot
    url: https://seaborn.pydata.org/generated/seaborn.regplot.html
defis:
  - affirmation: "La bande de `regplot` ne montre pas où tombent la plupart des points."
    reponse: vrai
    explication: "Elle porte sur la droite estimée."
    phrase: "Lire la bande comme l'étendue des points : elle décrit l'incertitude sur la droite, pas sur les individus."
  - affirmation: "`regplot` affiche les points sans aucune droite."
    reponse: faux
    explication: "Il ajoute une régression."
    phrase: "`regplot` dessine **un nuage de points avec une régression ajustée et sa bande de confiance**."
---

## Définition

`regplot` dessine **un nuage de points avec une régression ajustée et sa bande de confiance**. `scatterplot` se contente des points.

## Analogie

Tendre un fil à travers des clous plantés pour voir la direction générale.

## En pratique

```python
import numpy as np
import seaborn as sns
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
x = rng.uniform(0, 10, 80)
y = 2 * x + rng.normal(0, 3, 80)
sns.regplot(x=x, y=y, ci=95)  # droite et bande à 95 %
plt.show()
```

## Pièges courants

- Lire la bande comme l'étendue des points : elle décrit l'incertitude sur la droite, pas sur les individus.
- Tracer une droite sur une relation courbe : regarder d'abord le nuage, essayer `order=2`.

## À retenir

- Points, droite et bande.
- Une droite n'est pas une preuve de linéarité.
