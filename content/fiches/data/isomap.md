---
mot: ISOMAP
titre: "Isomap"
niveau: 1
voir_aussi: [MANIFOLD, MDS, LLE]
docs:
  - titre: "scikit-learn – Isomap"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.manifold.Isomap.html
defis:
  - affirmation: "Le nombre de voisins change fortement le résultat d'Isomap."
    reponse: vrai
    explication: "Il définit le graphe parcouru."
    phrase: "Le nombre de voisins est décisif."
  - affirmation: "Isomap est une projection linéaire."
    reponse: faux
    explication: "Il suit une surface courbe."
    phrase: "Croire qu'il s'agit d'une projection linéaire comme la PCA : il déplie des formes courbes."
---

## Définition

**Isomap réduit la dimension en préservant les distances mesurées le long de la surface des données**. Il les approche par les plus courts chemins dans un graphe de voisins.

## Analogie

Mettre à plat un tapis roulé : ce qui compte est la distance sur le tapis, pas à travers le rouleau.

## En pratique

```python
from sklearn.datasets import make_swiss_roll
from sklearn.manifold import Isomap

X, _ = make_swiss_roll(n_samples=300)
plat = Isomap(n_neighbors=10, n_components=2).fit_transform(X)
print(plat.shape)  # de 3 dimensions à 2
```

## Pièges courants

- Choisir trop de voisins : des raccourcis traversent les plis, il faut tester des valeurs plus petites.
- Croire qu'il s'agit d'une projection linéaire comme la PCA : il déplie des formes courbes.

## À retenir

- Distances le long du graphe de voisins.
- Le nombre de voisins est décisif.
