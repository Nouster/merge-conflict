---
mot: SERIES
titre: "Series (colonne pandas)"
niveau: 3
voir_aussi: [SHAPE, PCT, SORT]
docs:
  - titre: "pandas – Series"
    url: https://pandas.pydata.org/docs/reference/api/pandas.Series.html
defis:
  - affirmation: "Une Series est un tableau à une dimension muni d'un index."
    reponse: vrai
    explication: "Chaque valeur porte une étiquette."
    phrase: "Une Series est **un tableau à une dimension dont chaque valeur porte une étiquette d'index**."
  - affirmation: "Additionner deux Series associe toujours les valeurs ligne à ligne."
    reponse: faux
    explication: "pandas aligne sur l'index."
    phrase: "Croire que `a + b` additionne ligne à ligne : pandas aligne sur l'index, utiliser `to_numpy()` si la position est voulue."
---

## Définition

Une Series est **un tableau à une dimension dont chaque valeur porte une étiquette d'index**. Une colonne de DataFrame en est une.

## Analogie

Une rangée de casiers nommés : on retrouve un objet par son nom, pas seulement par sa place.

## En pratique

```python
import pandas as pd

a = pd.Series([1, 2], index=["x", "y"])
b = pd.Series([10, 20], index=["y", "z"])

print(a + b)                  # aligné sur l'index : x et z valent NaN
print(a.add(b, fill_value=0))  # les absents comptent pour 0
```

## Pièges courants

- Croire que `a + b` additionne ligne à ligne : pandas aligne sur l'index, utiliser `to_numpy()` si la position est voulue.
- Affecter à une colonne une Series à l'index différent : réaligner ou réinitialiser l'index avant.

## À retenir

- Des valeurs plus un index.
- L'alignement se fait par étiquette.
