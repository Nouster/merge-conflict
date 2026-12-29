---
mot: DBSCAN
titre: "DBSCAN"
niveau: 1
voir_aussi: [HDBSCAN, EPS, OUTLIER]
docs:
  - titre: "scikit-learn – DBSCAN"
    url: https://scikit-learn.org/stable/modules/clustering.html#dbscan
defis:
  - affirmation: "DBSCAN n'a pas besoin du nombre de clusters à l'avance."
    reponse: vrai
    explication: "Il suit la densité."
    phrase: "Il n'a pas besoin du nombre de clusters."
  - affirmation: "L'étiquette -1 désigne le premier cluster."
    reponse: faux
    explication: "Elle désigne le bruit."
    phrase: "Prendre l'étiquette -1 pour un cluster : elle désigne le bruit."
---

## Définition

DBSCAN regroupe les **points situés dans des zones denses** et laisse les isolés en bruit. Il n'a pas besoin du nombre de clusters.

## Analogie

Sur une photo de foule, les attroupements se voient ; le passant seul n'appartient à aucun.

## En pratique

```python
from sklearn.cluster import DBSCAN

X = [[1], [1.2], [1.1], [8], [8.1], [8.2], [50]]
labels = DBSCAN(eps=0.5, min_samples=3).fit_predict(X)
print(labels)  # -1 désigne le bruit
```

## Pièges courants

- Garder `eps` par défaut : le choisir selon l'échelle des données.
- Prendre l'étiquette -1 pour un cluster : elle désigne le bruit.

## À retenir

- Basé sur la densité, trouve des formes libres.
- `eps` et `min_samples` sont à régler.
