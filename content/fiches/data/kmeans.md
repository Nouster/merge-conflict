---
mot: KMEANS
titre: "K-means"
niveau: 2
voir_aussi: [CENTROID, KMEDOIDS, ARI]
docs:
  - titre: "scikit-learn – Clustering"
    url: https://scikit-learn.org/stable/modules/clustering.html
defis:
  - affirmation: "Le nombre de groupes est fixé avant l'entraînement."
    reponse: vrai
    explication: "Il s'agit du paramètre k."
    phrase: "k se choisit à l'avance."
  - affirmation: "Chaque centre est obligatoirement un point du jeu de données."
    reponse: faux
    explication: "C'est une moyenne."
    phrase: "Contrairement aux k-médoïdes, un centre n'est pas forcément un point réel."
---

## Définition

**KMeans** partage les données en **k groupes** en alternant affectation au centre le plus proche et recalcul des centres comme **moyennes**. Contrairement aux k-médoïdes, un centre n'est pas forcément un point réel.

## Analogie

Placer k kiosques dans une ville, puis déplacer chacun au milieu de ses clients, jusqu'à stabilité.

## En pratique

```python
from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs

X, _ = make_blobs(n_samples=150, centers=3, random_state=0)
km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)
km.cluster_centers_   # chaque centre = moyenne de son groupe
```

## Pièges courants

- Oublier la mise à l'échelle : standardiser, sinon une variable domine la distance.
- Croire qu'un seul démarrage suffit : lancer plusieurs initialisations avec `n_init`.

## À retenir

- k se choisit à l'avance.
- Préfère des groupes compacts et arrondis.
