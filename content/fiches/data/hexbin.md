---
mot: HEXBIN
titre: "Hexbin"
niveau: 2
voir_aussi: [SCATTERPLOT, DENSITY, BINS]
docs:
  - titre: "Matplotlib – hexbin"
    url: https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.hexbin.html
defis:
  - affirmation: "La taille des cases d'un hexbin peut changer le motif visible."
    reponse: vrai
    explication: "D'où l'intérêt d'en essayer plusieurs."
    phrase: "Garder la taille de grille par défaut sans la questionner : essayer plusieurs `gridsize`, le motif change."
  - affirmation: "Un hexbin dessine chaque point individuellement."
    reponse: faux
    explication: "Il compte les points par case."
    phrase: "Un hexbin **découpe le plan en hexagones et colore chacun selon le nombre de points qu'il contient**."
---

## Définition

Un hexbin **découpe le plan en hexagones et colore chacun selon le nombre de points qu'il contient**. Quand des milliers de points se recouvrent, il révèle où ils se concentrent.

## Analogie

Une photo aérienne de foule découpée en alvéoles : on ne voit plus chaque personne, mais on voit les attroupements.

## En pratique

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(0)
x = rng.normal(size=20000)
y = x + rng.normal(size=20000)
plt.hexbin(x, y, gridsize=30)   # couleur = effectif par case
plt.colorbar()
plt.savefig("densite.png")
```

## Pièges courants

- Garder la taille de grille par défaut sans la questionner : essayer plusieurs `gridsize`, le motif change.
- Oublier la barre de couleur : sans elle, impossible de savoir ce que vaut une teinte.

## À retenir

- Trop de points : compter par case.
- La taille des cases change la lecture.
