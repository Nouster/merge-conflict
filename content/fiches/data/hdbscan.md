---
mot: HDBSCAN
titre: "HDBSCAN"
niveau: 1
voir_aussi: [DBSCAN, DENDROGRAM]
docs:
  - titre: "scikit-learn – HDBSCAN"
    url: https://scikit-learn.org/stable/modules/clustering.html#hdbscan
defis:
  - affirmation: "HDBSCAN sait gérer des clusters de densités différentes."
    reponse: vrai
    explication: "Il explore plusieurs niveaux de densité."
    phrase: "Il gère ainsi des groupes plus ou moins serrés."
  - affirmation: "HDBSCAN ne laisse jamais de point en bruit."
    reponse: faux
    explication: "Certains points restent à part."
    phrase: "certains restent du bruit, et c'est voulu"
---

## Définition

HDBSCAN construit une **hiérarchie de clusters par densité**, puis garde les plus stables. Il gère ainsi des groupes plus ou moins serrés.

## Analogie

Regarder une carte à plusieurs zooms et retenir les villes qui restent visibles longtemps.

## En pratique

```python
from sklearn.cluster import HDBSCAN

X = [[1], [1.1], [1.2], [9], [9.5], [10]]
labels = HDBSCAN(min_cluster_size=3).fit_predict(X)  # sans eps
print(labels)
```

## Pièges courants

- Croire qu'il n'y a rien à régler : ajuster au moins `min_cluster_size`.
- Forcer chaque point dans un groupe : certains restent du bruit, et c'est voulu.

## À retenir

- Densité plus hiérarchie.
- Supporte des densités différentes.
