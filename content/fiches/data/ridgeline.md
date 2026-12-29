---
mot: RIDGELINE
titre: Ridgeline (courbes en crêtes empilées)
niveau: 3
voir_aussi: [DENSITY, VIOLIN, FACET]
docs:
  - titre: seaborn – Overlapping densities
    url: https://seaborn.pydata.org/examples/kde_ridgeplot.html
defis:
  - affirmation: "Un graphique en crêtes compare la forme de plusieurs distributions."
    reponse: vrai
    explication: "Une courbe par groupe."
    phrase: "Une courbe de densité par groupe, empilées avec chevauchement."
  - affirmation: "La hauteur d'une crête indique toujours le nombre d'observations."
    reponse: faux
    explication: "Une densité est normalisée."
    phrase: "Lire la hauteur comme un effectif : une densité est normalisée, afficher le nombre par groupe."
---

## Définition

Un graphique ridgeline **empile les courbes de densité de plusieurs groupes, avec un léger chevauchement**. On voit d'un coup d'œil une distribution se décaler, par exemple une latence mois après mois.

## Analogie

Des chaînes de montagnes vues l'une derrière l'autre.

## En pratique

```python
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from scipy.stats import gaussian_kde

rng = np.random.default_rng(0)
x = np.linspace(50, 250, 200)
for i, mu in enumerate([100, 120, 150]):   # trois mois
    y = gaussian_kde(rng.normal(mu, 15, 300))(x)
    plt.fill_between(x, i * 0.015, i * 0.015 + y, alpha=0.7, zorder=-i)
plt.savefig("cretes.png")
```

## Pièges courants

- Lire la hauteur comme un effectif : une densité est normalisée, afficher le nombre par groupe.
- Empiler des dizaines de groupes très chevauchés : les courbes se masquent, regrouper ou réduire le recouvrement.

## À retenir

- Une courbe de densité par groupe, empilées avec chevauchement.
- Idéal pour voir une dérive dans le temps.
