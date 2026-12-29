---
mot: ECDF
titre: ECDF (fonction de répartition empirique)
niveau: 2
voir_aussi: [HIST, DENSITY, BINS]
docs:
  - titre: seaborn – ecdfplot
    url: https://seaborn.pydata.org/generated/seaborn.ecdfplot.html
defis:
  - affirmation: "Sur une ECDF, une pente raide indique beaucoup de valeurs."
    reponse: vrai
    explication: "La courbe monte vite là où elles se serrent."
    phrase: "Lire une bosse dans la courbe comme un pic : ce sont les pentes raides qui signalent les zones denses."
  - affirmation: "L'ECDF exige de choisir une largeur de classe."
    reponse: faux
    explication: "Elle n'a ni classes ni lissage."
    phrase: "Elle ne demande ni classes ni lissage, contrairement à l'histogramme ou à la densité."
---

## Définition

L'ECDF donne, pour chaque x, **la proportion d'observations inférieures ou égales à x**. Elle ne demande ni classes ni lissage, contrairement à l'histogramme ou à la densité.

## Analogie

Le compteur d'arrivées d'une course : à telle minute, quelle part des coureurs a fini.

## En pratique

```python
import numpy as np

temps = np.array([12, 15, 15, 20, 90])
x = np.sort(temps)
part = np.arange(1, len(x) + 1) / len(x)  # part des valeurs <= x
print(list(zip(x, part)))
```

## Pièges courants

- Lire une bosse dans la courbe comme un pic : ce sont les pentes raides qui signalent les zones denses.
- La croire capable de redescendre : une proportion cumulée ne fait que monter.

## À retenir

- De 0 à 1, toujours croissante.
- La médiane se lit à 0,5.
