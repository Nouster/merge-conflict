---
mot: BAND
titre: "Band (bande d'incertitude)"
niveau: 2
voir_aussi: [BOXPLOT, CONFIDENCE, SCATTERPLOT]
docs:
  - titre: "seaborn – Statistical estimation and error bars"
    url: https://seaborn.pydata.org/tutorial/error_bars.html
defis:
  - affirmation: "Une bande peut représenter différentes mesures d'incertitude."
    reponse: vrai
    explication: "D'où l'importance de la légende."
    phrase: "Afficher une bande sans dire ce qu'elle mesure : préciser écart-type, erreur type ou intervalle de confiance."
  - affirmation: "Un ruban de confiance montre où tombent tous les points."
    reponse: faux
    explication: "Il porte sur l'estimation."
    phrase: "Lire un ruban de confiance comme l'étendue des données : il porte sur l'estimation, pas sur chaque point."
---

## Définition

Une *band* est une **surface ombrée entre une borne basse et une borne haute le long d'une courbe**. Elle montre d'un coup d'œil où l'estimation est fiable et où elle flotte, là où des barres d'erreur surchargeraient le tracé.

## Analogie

Le cône d'une prévision de cyclone : la trajectoire est une ligne, le doute est la zone autour.

## En pratique

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

x = [1, 2, 3]
y = [10, 12, 15]
plt.plot(x, y)
plt.fill_between(x, [9, 10, 11], [11, 14, 19], alpha=0.3)  # la bande
plt.savefig("bande.png")
```

## Pièges courants

- Afficher une bande sans dire ce qu'elle mesure : préciser écart-type, erreur type ou intervalle de confiance.
- Lire un ruban de confiance comme l'étendue des données : il porte sur l'estimation, pas sur chaque point.

## À retenir

- Une courbe pour l'estimation, un ruban pour le doute.
- Toujours légender ce que couvre le ruban.
