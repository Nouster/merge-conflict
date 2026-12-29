---
mot: REPEAT
titre: "np.repeat"
niveau: 2
voir_aussi: [FILL, OVERSAMPLE]
docs:
  - titre: "NumPy – repeat"
    url: https://numpy.org/doc/stable/reference/generated/numpy.repeat.html
defis:
  - affirmation: "Sans `axis`, `np.repeat` aplatit le tableau."
    reponse: vrai
    explication: "Le résultat est à une dimension."
    phrase: "Oublier `axis` sur une matrice : le résultat est aplati ; préciser l'axe voulu."
  - affirmation: "`np.repeat` et `np.tile` rangent les valeurs dans le même ordre."
    reponse: faux
    explication: "L'un duplique les éléments, l'autre le bloc."
    phrase: "Prendre `repeat` pour `tile` : l'ordre des valeurs diffère ; vérifier sur un petit tableau."
---

## Définition

`np.repeat` **duplique chaque élément sur place** un nombre donné de fois. `np.tile`, lui, recopie le tableau entier bout à bout.

## Analogie

Bégayer chaque syllabe, au lieu de rechanter tout le refrain.

## En pratique

```python
import numpy as np

a = np.array([1, 2])
print(np.repeat(a, 3))  # [1 1 1 2 2 2] : élément par élément
print(np.tile(a, 3))    # [1 2 1 2 1 2] : bloc entier
```

## Pièges courants

- Oublier `axis` sur une matrice : le résultat est aplati ; préciser l'axe voulu.
- Prendre `repeat` pour `tile` : l'ordre des valeurs diffère ; vérifier sur un petit tableau.

## À retenir

- Élément par élément.
- `tile` répète le bloc.
