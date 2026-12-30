---
mot: ERRORBAR
titre: "errorbar (barres d'erreur)"
niveau: 3
voir_aussi: [CONFIDENCE, BAND, STD]
docs:
  - titre: "Matplotlib – errorbar"
    url: https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.errorbar.html
defis:
  - affirmation: "Deux graphiques aux mêmes données peuvent avoir des barres de tailles différentes."
    reponse: vrai
    explication: "Écart-type et erreur standard diffèrent."
    phrase: "Plusieurs définitions existent."
  - affirmation: "Une barre d'erreur représente toujours un intervalle à 95 %."
    reponse: faux
    explication: "Il faut lire la légende."
    phrase: "Sa légende doit dire ce qu'elle représente : écart-type, erreur standard ou intervalle de confiance."
---

## Définition

Une **barre d'erreur** **montre l'incertitude ou la dispersion autour d'un point**. Sa légende doit dire ce qu'elle représente : écart-type, erreur standard ou intervalle de confiance.

## Analogie

Une heure d'arrivée annoncée « 18 h, à dix minutes près ».

## En pratique

```python
import matplotlib.pyplot as plt
import numpy as np

scores = np.array([[0.80, 0.84, 0.82], [0.85, 0.79, 0.90]])
moy = scores.mean(axis=1)
ecart = scores.std(axis=1, ddof=1)     # écart-type entre plis

fig, ax = plt.subplots()
ax.errorbar(["A", "B"], moy, yerr=ecart, fmt="o", capsize=4)
ax.set_title("Moyenne ± 1 écart-type")
```

## Pièges courants

- Comparer deux modèles sur leur seule moyenne : afficher la dispersion entre plis ou entre graines.
- Laisser les barres sans légende : préciser la grandeur tracée.

## À retenir

- Point = estimation, barre = incertitude ou dispersion.
- Plusieurs définitions existent.
- seaborn utilise le paramètre `errorbar`.
