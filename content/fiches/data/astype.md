---
mot: ASTYPE
titre: "astype"
niveau: 3
voir_aussi: [DTYPE, CAST, COERCE]
docs:
  - titre: "pandas – DataFrame.astype"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.astype.html
  - titre: "NumPy – ndarray.astype"
    url: https://numpy.org/doc/stable/reference/generated/numpy.ndarray.astype.html
defis:
  - affirmation: "astype renvoie un nouvel objet sans modifier l'original."
    reponse: vrai
    explication: "Il faut réaffecter le résultat."
    phrase: "La méthode `astype` **convertit vers le type demandé et renvoie un nouvel objet**."
  - affirmation: "Convertir des flottants en entiers avec astype arrondit au plus proche."
    reponse: faux
    explication: "La partie décimale est tronquée."
    phrase: "Croire à un arrondi : la conversion vers un entier tronque vers zéro, appelez `round()` avant."
---

## Définition

La méthode `astype` **convertit vers le type demandé et renvoie un nouvel objet**. Elle sert à fixer un schéma et à réduire la mémoire, par exemple en passant de `float64` à `float32`.

## Analogie

Transvaser dans un récipient d'une autre taille : ce qui ne rentre pas est perdu.

## En pratique

```python
import numpy as np

x = np.array([1.9, -1.9, 2.5])
print(x.astype(np.int64))  # troncature : [ 1 -1  2]
print(x.round().astype(np.int64))
print(x.dtype)  # inchangé : float64
```

## Pièges courants

- Croire à un arrondi : la conversion vers un entier tronque vers zéro, appelez `round()` avant.
- Oublier de réaffecter : `astype` ne modifie pas l'original, écrivez `x = x.astype(...)`.

## À retenir

- Nouvel objet, type imposé.
- Attention aux pertes de précision.
