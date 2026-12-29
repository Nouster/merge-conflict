---
mot: CONTOUR
titre: "Courbes de niveau"
niveau: 2
voir_aussi: [BUBBLE, PYPLOT]
docs:
  - titre: "Matplotlib – pyplot.contour"
    url: https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.contour.html
defis:
  - affirmation: "Tous les points d'une même ligne ont la même valeur."
    reponse: vrai
    explication: "C'est la définition d'une courbe de niveau."
    phrase: "trace **les lignes qui relient les points de même valeur**"
  - affirmation: "Des lignes très rapprochées indiquent une zone presque plate."
    reponse: faux
    explication: "La valeur y change vite."
    phrase: "Lire des lignes serrées comme une zone plate : elles signalent au contraire une variation rapide."
---

## Définition

Un contour plot trace **les lignes qui relient les points de même valeur** d'une fonction à deux variables. Une heatmap, elle, colore chaque case sans tracer de frontière.

## Analogie

Une carte de randonnée : des lignes serrées annoncent une pente raide.

## En pratique

```python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-3, 3, 100)
X, Y = np.meshgrid(x, x)
Z = X**2 + 2 * Y**2  # une cuvette
courbes = plt.contour(X, Y, Z, levels=[1, 4, 9])
plt.clabel(courbes)  # étiquette chaque niveau
plt.show()
```

## Pièges courants

- Passer des vecteurs sans grille à `contour` : construire X et Y avec `np.meshgrid`.
- Lire des lignes serrées comme une zone plate : elles signalent au contraire une variation rapide.

## À retenir

- Une ligne = une valeur constante.
- Lignes serrées, pente forte.
