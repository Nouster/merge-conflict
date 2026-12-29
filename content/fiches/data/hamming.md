---
mot: HAMMING
titre: "Distance de Hamming"
niveau: 1
voir_aussi: [MANHATTAN, EUCLIDEAN, DISTANCE]
docs:
  - titre: "SciPy – distance.hamming"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.hamming.html
defis:
  - affirmation: "Elle exige deux suites de même longueur."
    reponse: vrai
    explication: "Chaque position se compare à son homologue."
    phrase: "Les deux suites ont la même longueur."
  - affirmation: "Elle mesure l'écart numérique entre les valeurs."
    reponse: faux
    explication: "Elle regarde seulement si elles diffèrent."
    phrase: "On compte les positions différentes."
---

## Définition

La **distance de Hamming compte les positions où deux suites de même longueur diffèrent**. Elle convient aux bits, aux chaînes et aux variables catégorielles encodées.

## Analogie

Comparer deux grilles de loto case par case et compter les cases qui ne concordent pas.

## En pratique

```python
a = "lapin"
b = "sapin"
distance = sum(x != y for x, y in zip(a, b))  # une seule position diffère
print(distance)
```

## Pièges courants

- L'appliquer à des suites de longueurs différentes : elle n'est pas définie, il faut une distance d'édition.
- Oublier que SciPy et scikit-learn renvoient une proportion : il faut multiplier par la longueur pour obtenir un compte.

## À retenir

- On compte les positions différentes.
- Les deux suites ont la même longueur.
