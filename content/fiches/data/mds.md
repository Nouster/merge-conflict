---
mot: MDS
titre: "MDS (positionnement multidimensionnel)"
niveau: 1
voir_aussi: [DISTANCE, ISOMAP]
docs:
  - titre: "scikit-learn – Manifold learning"
    url: https://scikit-learn.org/stable/modules/manifold.html
defis:
  - affirmation: "Les axes d'une projection MDS ont toujours une signification précise."
    reponse: faux
    explication: "Ils sont arbitraires."
    phrase: "Lire un sens dans les axes : seules les distances entre points s'interprètent."
  - affirmation: "Le MDS cherche à conserver les distances entre les points."
    reponse: vrai
    explication: "C'est son critère."
    phrase: "Entrée : des distances ; sortie : des positions."
---

## Définition

Le **MDS** place des points dans un petit espace en **respectant au mieux leurs distances deux à deux**. Il sert à voir sur un plan des données dont on connaît surtout les écarts.

## Analogie

Redessiner une carte à partir du seul tableau des kilomètres entre villes.

## En pratique

```python
from sklearn.manifold import MDS

X = [[0, 0], [1, 0], [4, 4], [5, 4]]
plan = MDS(n_components=2, random_state=0).fit_transform(X)
print(plan.shape)  # (4, 2) : une position par point
```

## Pièges courants

- Lire un sens dans les axes : seules les distances entre points s'interprètent.
- Croire les distances parfaitement conservées : regarder l'erreur résiduelle, appelée stress.

## À retenir

- Entrée : des distances ; sortie : des positions.
- Rotation et miroir ne changent rien au résultat.
