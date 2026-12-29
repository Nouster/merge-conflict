---
mot: MANHATTAN
titre: "Distance de Manhattan"
niveau: 1
voir_aussi: [EUCLIDEAN, MINKOWSKI, HAMMING]
docs:
  - titre: "scikit-learn – manhattan_distances"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.manhattan_distances.html
defis:
  - affirmation: "Elle additionne les écarts absolus axe par axe."
    reponse: vrai
    explication: "C'est sa définition même."
    phrase: "Somme des écarts absolus."
  - affirmation: "Elle donne toujours la même valeur que la distance en ligne droite."
    reponse: faux
    explication: "En diagonale, le trajet en quadrillage est plus long."
    phrase: "La confondre avec la distance à vol d'oiseau : pour le même trajet, l'une donne 7 et l'autre 5."
---

## Définition

La **distance de Manhattan additionne les écarts absolus sur chaque axe**. Elle mesure un trajet en quadrillage plutôt qu'en ligne droite.

## Analogie

Un taxi dans une ville en damier : il compte les rues vers l'est, puis vers le nord.

## En pratique

```python
a = (0, 0)
b = (3, 4)
distance = sum(abs(x - y) for x, y in zip(a, b))  # 3 + 4 = 7
print(distance)
```

## Pièges courants

- La confondre avec la distance à vol d'oiseau : pour le même trajet, l'une donne 7 et l'autre 5.
- Mélanger des axes d'échelles très différentes : le plus grand écrase les autres, il faut mettre à l'échelle.

## À retenir

- Somme des écarts absolus.
- Aussi appelée distance L1.
