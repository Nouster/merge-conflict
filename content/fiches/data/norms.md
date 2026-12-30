---
mot: NORMS
titre: "Normes"
niveau: 1
voir_aussi: [VECTOR, RIDGE, LASSO]
docs:
  - titre: "numpy – linalg.norm"
    url: https://numpy.org/doc/stable/reference/generated/numpy.linalg.norm.html
defis:
  - affirmation: "Les pénalités L1 et L2 ont exactement le même effet sur les coefficients."
    reponse: faux
    explication: "Seule L1 les annule facilement."
    phrase: "Croire L1 et L2 interchangeables en pénalité : L1 peut annuler des coefficients, L2 les réduit."
  - affirmation: "La norme L1 additionne les valeurs absolues."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "L1 : somme des valeurs absolues."
---

## Définition

Les **norms** sont des façons de **mesurer la taille d'un vecteur**. L1 additionne les valeurs absolues, L2 est la longueur habituelle : en pénalité, elles retiennent les coefficients.

## Analogie

Mesurer un trajet en pâtés de maisons ou à vol d'oiseau.

## En pratique

```python
import numpy as np

v = np.array([3, -4])
print(np.linalg.norm(v, 1))  # L1 : 7.0
print(np.linalg.norm(v))     # L2 : 5.0
```

## Pièges courants

- Oublier les valeurs absolues en L1 : les signes s'annuleraient.
- Croire L1 et L2 interchangeables en pénalité : L1 peut annuler des coefficients, L2 les réduit.

## À retenir

- L1 : somme des valeurs absolues.
- L2 : racine de la somme des carrés.
