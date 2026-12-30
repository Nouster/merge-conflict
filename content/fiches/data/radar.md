---
mot: RADAR
titre: "Graphique radar"
niveau: 2
voir_aussi: [PIE, BAR]
docs:
  - titre: "Matplotlib – Radar chart"
    url: https://matplotlib.org/stable/gallery/specialty_plots/radar_chart.html
defis:
  - affirmation: "L'ordre des axes modifie la surface dessinée."
    reponse: vrai
    explication: "Les valeurs voisines changent."
    phrase: "Juger un profil à l'aire du polygone : elle change avec l'ordre des axes."
  - affirmation: "Le graphique radar est idéal pour lire des valeurs très précises."
    reponse: faux
    explication: "Les rayons se comparent mal."
    phrase: "Il sert à comparer quelques profils d'un coup d'œil, pas à lire des valeurs précises."
---

## Définition

Un graphique radar place **un axe par critère autour d'un centre, puis relie les valeurs en polygone**. Il sert à comparer quelques profils d'un coup d'œil, pas à lire des valeurs précises.

## Analogie

La fiche d'un personnage de jeu : force, vitesse, magie, dessinées en toile d'araignée.

## En pratique

```python
import numpy as np
import matplotlib.pyplot as plt

criteres = ["vitesse", "coût", "précision", "mémoire"]
valeurs = [0.8, 0.5, 0.9, 0.4]
angles = np.linspace(0, 2 * np.pi, len(criteres), endpoint=False)
ax = plt.subplot(polar=True)  # repère polaire
ax.plot(np.append(angles, angles[0]), valeurs + valeurs[:1])
ax.set_xticks(angles, criteres)
plt.show()
```

## Pièges courants

- Juger un profil à l'aire du polygone : elle change avec l'ordre des axes.
- Mélanger des échelles brutes : ramener d'abord les critères sur une même échelle et un même sens.

## À retenir

- Un axe par critère.
- L'aire du polygone n'est pas un score.
