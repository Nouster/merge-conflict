---
mot: KDE
titre: Estimation par noyau (KDE)
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Estimation par noyau (KDE)
  url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.gaussian_kde.html
defis:
- affirmation: La largeur de bande d'une KDE change le lissage de la courbe.
  reponse: vrai
  explication: C'est un histogramme lissé.
  phrase: C'est un histogramme lissé
- affirmation: La hauteur d'une courbe KDE donne directement la probabilité d'une valeur.
  reponse: faux
  explication: C'est une densité, seule l'aire en est une.
  phrase: 'Lire la hauteur comme une probabilité : c''est une densité, seule l''aire en est une.'
---

## Définition

La KDE **estime une densité en posant une petite cloche sur chaque point** puis en les additionnant. Elle donne une version lissée de l'histogramme.

## Analogie

Des tas de sable versés sur chaque mesure, qui se fondent en une seule dune.

## En pratique

```python
import numpy as np
from scipy.stats import gaussian_kde

x = np.array([1.0, 1.5, 2.0, 5.0])
kde = gaussian_kde(x)   # densité lissée
print(kde([1.5, 4.0]))
```

## Pièges courants

- Lire la hauteur comme une probabilité : c'est une densité, seule l'aire en est une.
- Garder le lissage par défaut sans regarder : il peut effacer un second pic.

## À retenir

- C'est un histogramme lissé
- La largeur de bande règle le lissage
