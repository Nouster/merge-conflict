---
mot: INERTIA
titre: Inertie (k-means)
niveau: 2
voir_aussi: [KMEANS, SILHOUETTE, WCSS]
docs:
  - titre: "scikit-learn – Clustering: K-means"
    url: https://scikit-learn.org/stable/modules/clustering.html
defis:
  - affirmation: "L'inertie seule ne permet pas de choisir k par son minimum."
    reponse: vrai
    explication: "Elle baisse quand k monte."
    phrase: "Choisir k à l'inertie minimale : elle baisse avec k, chercher le coude ou utiliser la silhouette."
  - affirmation: "L'inertie mesure aussi la séparation entre les groupes."
    reponse: faux
    explication: "Elle ne mesure que la compacité."
    phrase: "Elle mesure la compacité, sans tenir compte de la séparation entre groupes comme le fait la silhouette."
---

## Définition

L'inertie est **la somme des carrés des distances entre chaque point et le centre de son groupe**. Elle mesure la compacité, sans tenir compte de la séparation entre groupes comme le fait la silhouette.

## Analogie

La longueur des laisses, au carré, entre chaque chien et son maître.

## En pratique

```python
from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs

X, _ = make_blobs(n_samples=300, centers=3, random_state=0)
for k in [2, 3, 4, 5]:
    m = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)
    print(k, round(m.inertia_))  # chercher le coude
```

## Pièges courants

- Choisir k à l'inertie minimale : elle baisse avec k, chercher le coude ou utiliser la silhouette.
- Comparer des inerties entre échelles différentes : la valeur dépend des unités, standardiser à l'identique.

## À retenir

- Plus petite = groupes plus compacts.
- À lire en courbe.
