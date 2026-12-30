---
mot: CLUSTER
titre: "Cluster (groupe)"
niveau: 1
voir_aussi: [CENTROID, SILHOUETTE, KMEDOIDS]
docs:
  - titre: "scikit-learn – Clustering"
    url: https://scikit-learn.org/stable/modules/clustering.html
defis:
  - affirmation: "Aucune étiquette n'est nécessaire pour former des clusters."
    reponse: vrai
    explication: "Le partitionnement est un apprentissage non supervisé."
    phrase: "Un groupe se découvre sans étiquettes."
  - affirmation: "Si k-means renvoie des groupes, c'est qu'ils existent."
    reponse: faux
    explication: "Il découpe n'importe quoi, même du bruit."
    phrase: "Croire que les groupes trouvés existent forcément : k-means en renvoie même sur du bruit."
---

## Définition

Un **cluster est un groupe d'exemples plus proches entre eux que des autres**. Il est découvert sans étiquettes, pour faire apparaître une structure dans les données.

## Analogie

Trier une caisse de boutons sans consigne : on fait des tas par ressemblance. Un autre trieur ferait peut-être d'autres tas.

## En pratique

```python
from sklearn.cluster import KMeans

X = [[1, 1], [1, 2], [8, 8], [9, 8]]
modele = KMeans(n_clusters=2, n_init=10).fit(X)
print(modele.labels_)  # le numéro de groupe de chaque point
```

## Pièges courants

- Croire que les groupes trouvés existent forcément : k-means en renvoie même sur du bruit.
- Lire le numéro d'un groupe comme un rang : il est arbitraire et peut changer d'un lancement à l'autre.

## À retenir

- Un groupe se découvre sans étiquettes.
- Son sens reste à interpréter par un humain.
