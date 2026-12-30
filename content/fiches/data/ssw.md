---
mot: SSW
titre: "SSW, dispersion interne"
niveau: 1
voir_aussi: [SSB, TSS, SSE]
docs:
  - titre: "scikit-learn – Clustering"
    url: https://scikit-learn.org/stable/modules/clustering.html
defis:
  - affirmation: "L'algorithme K-means cherche à réduire cette somme."
    reponse: vrai
    explication: "Scikit-learn l'appelle inertie."
    phrase: "K-means cherche à la réduire."
  - affirmation: "Le meilleur nombre de groupes est celui qui rend cette somme la plus faible."
    reponse: faux
    explication: "Un groupe par point la rendrait nulle."
    phrase: "Choisir le nombre de groupes qui la minimise : elle baisse dès qu'on en ajoute, chercher plutôt un coude."
---

## Définition

La SSW est **la somme des carrés des distances entre chaque point et le centre de son groupe**. Plus elle est petite, plus les groupes sont compacts.

## Analogie

Mesurer à quel point les élèves de chaque équipe restent serrés autour de leur capitaine.

## En pratique

```python
import numpy as np

groupes = [np.array([1.0, 3.0]), np.array([10.0, 12.0])]
ssw = sum(((g - g.mean()) ** 2).sum() for g in groupes)  # écarts au centre du groupe
print(ssw)  # 4.0
```

## Pièges courants

- Choisir le nombre de groupes qui la minimise : elle baisse dès qu'on en ajoute, chercher plutôt un coude.
- La comparer entre jeux d'échelles différentes : sa valeur dépend des unités.

## À retenir

- SSW : compacité interne des groupes.
- K-means cherche à la réduire.
