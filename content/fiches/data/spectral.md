---
mot: SPECTRAL
titre: "Clustering spectral"
niveau: 1
voir_aussi: [CLUSTER, MANIFOLD, DBSCAN]
docs:
  - titre: "scikit-learn – SpectralClustering"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.cluster.SpectralClustering.html
defis:
  - affirmation: "Il peut séparer deux anneaux emboîtés."
    reponse: vrai
    explication: "Il suit les liens de voisinage."
    phrase: "Utile pour des formes non convexes."
  - affirmation: "Il convient sans peine à des millions de points."
    reponse: faux
    explication: "Son coût grimpe vite."
    phrase: "L'utiliser sur un très grand jeu de données : le calcul du graphe et des vecteurs propres devient lourd."
---

## Définition

Le **clustering spectral relie les points proches dans un graphe, puis utilise les vecteurs propres de ce graphe**. Il sépare ainsi des formes que des groupes ronds ne peuvent pas décrire.

## Analogie

Deux rondes d'enfants l'une dans l'autre : on les distingue en suivant qui tient la main de qui.

## En pratique

```python
from sklearn.datasets import make_circles
from sklearn.cluster import SpectralClustering

X, _ = make_circles(n_samples=200, factor=0.3, noise=0.05)
modele = SpectralClustering(n_clusters=2, affinity="nearest_neighbors")
print(modele.fit_predict(X))  # un numéro par anneau
```

## Pièges courants

- Oublier de choisir le nombre de groupes : il reste à fournir, la méthode ne le devine pas ici.
- L'utiliser sur un très grand jeu de données : le calcul du graphe et des vecteurs propres devient lourd.

## À retenir

- Un graphe de similarité, puis ses vecteurs propres.
- Utile pour des formes non convexes.
