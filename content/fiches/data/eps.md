---
mot: EPS
titre: "eps, rayon de DBSCAN"
niveau: 1
voir_aussi: [DBSCAN, HDBSCAN, DENSITY]
docs:
  - titre: "scikit-learn – Clustering"
    url: https://scikit-learn.org/stable/modules/clustering.html
defis:
  - affirmation: "Un `eps` trop grand peut fusionner tous les points en un seul groupe."
    reponse: vrai
    explication: "Tout le monde devient voisin."
    phrase: "Trop petit : du bruit partout. Trop grand : tout fusionne."
  - affirmation: "La valeur par défaut d'`eps` convient à toutes les données."
    reponse: faux
    explication: "Elle dépend des unités."
    phrase: "Garder la valeur par défaut : elle dépend de l'échelle des données, il faut la choisir."
---

## Définition

`eps` est **le rayon qui définit le voisinage d'un point dans DBSCAN**. Avec `min_samples`, il décide quelles zones sont assez denses pour former un groupe.

## Analogie

La longueur d'un bras dans une foule : on est voisins si l'on peut se toucher.

## En pratique

```python
from sklearn.cluster import DBSCAN

X = [[1], [1.2], [1.4], [9]]
model = DBSCAN(eps=0.5, min_samples=2).fit(X)  # rayon de voisinage
print(model.labels_)  # -1 désigne le bruit
```

## Pièges courants

- Garder la valeur par défaut : elle dépend de l'échelle des données, il faut la choisir.
- Croire qu'`eps` fixe la taille d'un groupe : les voisinages s'enchaînent et il peut être bien plus grand.

## À retenir

- `eps` = rayon du voisinage.
- Trop petit : du bruit partout. Trop grand : tout fusionne.
