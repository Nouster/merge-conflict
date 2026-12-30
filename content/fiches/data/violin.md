---
mot: VIOLIN
titre: "Violin plot"
niveau: 2
voir_aussi: [BINS, LEGEND]
docs:
  - titre: "Matplotlib – violinplot"
    url: https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.violinplot.html
defis:
  - affirmation: "Un violin plot peut révéler deux bosses qu'une boîte à moustaches cache."
    reponse: vrai
    explication: "Il montre la densité."
    phrase: "La boîte à moustaches résume des quartiles ; lui montre aussi les bosses."
  - affirmation: "Avec dix points, la forme d'un violon est très fiable."
    reponse: faux
    explication: "La densité lissée invente des détails."
    phrase: "Lire la forme comme exacte avec dix points : la densité est lissée ; montrer les points."
---

## Définition

Un **violin** plot dessine **la densité estimée d'une variable, en miroir**. La boîte à moustaches résume des quartiles ; lui montre aussi les bosses.

## Analogie

La silhouette d'une foule vue d'en haut : large là où l'on se presse.

## En pratique

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(0)
data = np.concatenate([rng.normal(0, 1, 200), rng.normal(5, 1, 200)])
fig, ax = plt.subplots()
ax.violinplot(data, showmedians=True)  # deux bosses visibles
```

## Pièges courants

- Lire la forme comme exacte avec dix points : la densité est lissée ; montrer les points.
- Croire que la courbe s'arrête aux vraies valeurs : le lissage peut suggérer des valeurs impossibles, selon la bibliothèque.

## À retenir

- Densité en miroir.
- Révèle plusieurs modes.
