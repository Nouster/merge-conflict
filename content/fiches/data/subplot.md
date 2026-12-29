---
mot: SUBPLOT
titre: "Subplot"
niveau: 2
voir_aussi: [LEGEND, VIOLIN]
docs:
  - titre: "Matplotlib – pyplot.subplots"
    url: https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.subplots.html
defis:
  - affirmation: "Sans argument, `plt.subplots()` renvoie un seul objet axes, non indexable."
    reponse: vrai
    explication: "Il n'y a pas de tableau."
    phrase: "Indexer `axes[0]` avec une seule case : `subplots()` renvoie alors un objet unique, à utiliser directement."
  - affirmation: "Des cases voisines partagent toujours la même échelle."
    reponse: faux
    explication: "Il faut le demander avec `sharey`."
    phrase: "Comparer deux cases aux échelles différentes : la comparaison trompe ; partager l'axe avec `sharey`."
---

## Définition

Un **subplot** est **un des graphiques disposés en grille dans une même figure**, avec ses propres axes. La figure est la page ; lui, une case.

## Analogie

Les vignettes d'une planche de bande dessinée.

## En pratique

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

fig, axes = plt.subplots(1, 2, sharey=True)  # 1 ligne, 2 cases
axes[0].plot([1, 2, 3])
axes[1].plot([3, 1, 2])
fig.tight_layout()
```

## Pièges courants

- Comparer deux cases aux échelles différentes : la comparaison trompe ; partager l'axe avec `sharey`.
- Indexer `axes[0]` avec une seule case : `subplots()` renvoie alors un objet unique, à utiliser directement.

## À retenir

- Une figure, plusieurs axes.
- Mêmes échelles pour comparer.
