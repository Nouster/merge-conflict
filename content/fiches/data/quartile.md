---
mot: QUARTILE
titre: "Quartile"
niveau: 3
voir_aussi: [IQR, BOXPLOT, DECILE]
docs:
  - titre: "NumPy – percentile"
    url: https://numpy.org/doc/stable/reference/generated/numpy.percentile.html
defis:
  - affirmation: "L'écart interquartile contient la moitié centrale des données."
    reponse: vrai
    explication: "Il va du premier au troisième quartile."
    phrase: "Entre le premier et le troisième quartile se trouve la moitié centrale des données."
  - affirmation: "Tous les outils calculent les quartiles de la même façon."
    reponse: faux
    explication: "Les méthodes d'interpolation diffèrent."
    phrase: "Comparer des quartiles de deux outils sans précaution : les conventions d'interpolation diffèrent, fixez la méthode."
---

## Définition

Les **quartiles** sont **les trois valeurs qui coupent des données triées en quatre parts égales**. Entre le premier et le troisième quartile se trouve la moitié centrale des données.

## Analogie

Une file rangée par taille, coupée en quatre groupes de même effectif.

## En pratique

```python
import numpy as np

x = [1, 2, 3, 4, 5, 6, 7, 8, 100]
q1, med, q3 = np.percentile(x, [25, 50, 75])
print(q1, med, q3, q3 - q1)  # l'extrême ne gonfle pas l'écart
```

## Pièges courants

- Comparer des quartiles de deux outils sans précaution : les conventions d'interpolation diffèrent, fixez la méthode.
- Supprimer tout point hors des moustaches : c'est un signal à examiner, pas une erreur prouvée.

## À retenir

- Trois coupures, quatre parts.
- Robuste aux extrêmes.
