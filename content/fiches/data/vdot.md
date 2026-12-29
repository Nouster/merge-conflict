---
mot: VDOT
titre: "vdot"
niveau: 3
voir_aussi: [VECTOR, MATMUL, COS]
docs:
  - titre: "NumPy – vdot"
    url: https://numpy.org/doc/stable/reference/generated/numpy.vdot.html
defis:
  - affirmation: "vdot conjugue son premier argument avant de multiplier."
    reponse: vrai
    explication: "Utile pour les complexes."
    phrase: "La fonction `np.vdot` **calcule un produit scalaire après avoir aplati les deux tableaux, en conjuguant le premier**."
  - affirmation: "Sur deux matrices, vdot renvoie une matrice."
    reponse: faux
    explication: "Elle renvoie un seul nombre."
    phrase: "Attendre un produit matriciel : `vdot` aplatit tout et renvoie un seul nombre, utilisez `@` pour des matrices."
---

## Définition

La fonction `np.vdot` **calcule un produit scalaire après avoir aplati les deux tableaux, en conjuguant le premier**. Sur des vecteurs réels, elle donne le même résultat que `np.dot`.

## Analogie

Dérouler deux tableaux en deux rubans, puis les multiplier case à case et tout additionner.

## En pratique

```python
import numpy as np

m = np.eye(2)
print(np.vdot(m, m))  # 2.0 : un seul nombre
print(m @ m)          # une matrice

a = np.array([1j])
print(np.vdot(a, a), np.dot(a, a))  # (1+0j) et (-1+0j)
```

## Pièges courants

- Attendre un produit matriciel : `vdot` aplatit tout et renvoie un seul nombre, utilisez `@` pour des matrices.
- Ignorer la conjugaison avec des complexes : l'ordre des arguments change le résultat.

## À retenir

- Aplatir, conjuguer, sommer.
- Un scalaire en sortie.
