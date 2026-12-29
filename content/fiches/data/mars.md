---
mot: MARS
titre: "MARS"
niveau: 1
voir_aussi: [SPLINE, HINGE]
docs:
  - titre: "Wikipedia – Multivariate adaptive regression splines"
    url: https://en.wikipedia.org/wiki/Multivariate_adaptive_regression_spline
defis:
  - affirmation: "Avec MARS, il faut indiquer à la main chaque point de rupture."
    reponse: faux
    explication: "L'algorithme les cherche."
    phrase: "Les ruptures sont trouvées automatiquement."
  - affirmation: "MARS se construit à partir de fonctions charnières."
    reponse: vrai
    explication: "Chacune est nulle d'un côté de son point de rupture."
    phrase: "Briques : des fonctions charnières."
---

## Définition

**MARS** est une régression qui **assemble des segments de droite et choisit seule les points de rupture**. Elle capte des effets qui changent de pente, tout en restant lisible.

## Analogie

Un tarif qui change de pente au-delà d'un certain volume, et dont il faut trouver le seuil.

## En pratique

```python
import numpy as np

x = np.array([0, 5, 10, 15])
charniere = np.maximum(0, x - 10)  # nulle avant 10, puis monte
print(2 * x + 3 * charniere)       # la pente change à 10
```

## Pièges courants

- Laisser ajouter des charnières sans élagage : supprimer celles qui n'apportent rien.
- Croire le modèle purement linéaire : chaque charnière change la pente.

## À retenir

- Briques : des fonctions charnières.
- Les ruptures sont trouvées automatiquement.
