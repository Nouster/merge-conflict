---
mot: LEGEND
titre: "Légende"
niveau: 2
voir_aussi: [SUBPLOT, VIOLIN]
docs:
  - titre: "Matplotlib – Axes.legend"
    url: https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.legend.html
defis:
  - affirmation: "Matplotlib construit la légende à partir des `label`."
    reponse: vrai
    explication: "Chaque série doit être nommée."
    phrase: "Elle naît des `label`."
  - affirmation: "`legend()` devine toute seule le nom des séries."
    reponse: faux
    explication: "Sans `label`, l'encadré reste vide."
    phrase: "Appeler `legend()` sans donner de `label` aux courbes : l'encadré reste vide ; nommer chaque série."
---

## Définition

La **legend** d'un graphique est **la clé qui relie couleurs, traits ou symboles aux séries**. Le titre dit ce que montre le graphique ; les axes disent en quelles unités.

## Analogie

Le petit encadré d'un plan de métro qui dit quelle couleur est quelle ligne.

## En pratique

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot([1, 2, 3], label="2025")
ax.plot([2, 2, 4], label="2026")
ax.legend()  # construite à partir des label
```

## Pièges courants

- Appeler `legend()` sans donner de `label` aux courbes : l'encadré reste vide ; nommer chaque série.
- Distinguer dix séries par la seule couleur : la lecture devient pénible ; étiqueter les courbes ou les séparer.

## À retenir

- Elle décode les séries.
- Elle naît des `label`.
