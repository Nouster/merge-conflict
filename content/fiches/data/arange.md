---
mot: ARANGE
titre: arange (suite régulière)
niveau: 3
voir_aussi: [ZEROS, NDIM]
docs:
  - titre: NumPy – numpy.arange
    url: https://numpy.org/doc/stable/reference/generated/numpy.arange.html
defis:
  - affirmation: "La borne de fin de `np.arange` est en principe exclue."
    reponse: vrai
    explication: "Comme `range`."
    phrase: "La fin est exclue, comme avec `range`."
  - affirmation: "`np.arange` avec un pas décimal donne toujours une longueur prévisible."
    reponse: faux
    explication: "Les arrondis peuvent la changer."
    phrase: "Utiliser un pas décimal en comptant sur la longueur : les arrondis la faussent, préférer `np.linspace`."
---

## Définition

`arange` crée un tableau de **valeurs régulièrement espacées d'un pas donné**, du départ jusqu'avant la fin. C'est le `range` de NumPy, qui accepte les décimaux.

## Analogie

Des poteaux plantés tous les deux mètres jusqu'au bout du champ.

## En pratique

```python
import numpy as np

X = np.arange(10)
for debut in np.arange(0, len(X), 4):   # pas = taille de lot
    print(X[debut:debut + 4])

print(np.linspace(0, 1, 5))             # nombre de points fixé
```

## Pièges courants

- Utiliser un pas décimal en comptant sur la longueur : les arrondis la faussent, préférer `np.linspace`.
- Attendre la borne de fin dans le résultat : elle est exclue, l'ajuster en conséquence.

## À retenir

- La fin est exclue, comme avec `range`.
- `arange` fixe le pas, `linspace` le nombre de points.
