---
mot: SPLINE
titre: "Spline"
niveau: 1
voir_aussi: [MARS, DEGREE]
docs:
  - titre: "scikit-learn – SplineTransformer"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.SplineTransformer.html
defis:
  - affirmation: "Plus une spline a de nœuds, meilleure elle est sur des données nouvelles."
    reponse: faux
    explication: "Trop de nœuds mènent au surapprentissage."
    phrase: "Multiplier les nœuds : la courbe suit alors le bruit, en limiter le nombre."
  - affirmation: "Une spline assemble plusieurs polynômes raccordés."
    reponse: vrai
    explication: "Les raccords se font aux nœuds."
    phrase: "Des morceaux raccordés aux nœuds."
---

## Définition

Une **spline** est une **courbe faite de petits polynômes raccordés en douceur**. Elle suit des formes variées sans les oscillations d'un seul polynôme de haut degré.

## Analogie

Une latte souple maintenue en quelques points.

## En pratique

```python
from sklearn.preprocessing import SplineTransformer

X = [[0], [1], [2], [3], [4]]
sp = SplineTransformer(n_knots=3, degree=3)  # les nœuds raccordent les morceaux
print(sp.fit_transform(X).shape)  # nouvelles colonnes
```

## Pièges courants

- Multiplier les nœuds : la courbe suit alors le bruit, en limiter le nombre.
- Extrapoler loin des données : se méfier des prédictions hors de la plage connue.

## À retenir

- Des morceaux raccordés aux nœuds.
- Souple sans degré élevé.
