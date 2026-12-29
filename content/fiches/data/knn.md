---
mot: KNN
titre: "k plus proches voisins (KNN)"
niveau: 1
voir_aussi: [EUCLIDEAN, VOTE, IFOREST]
docs:
  - titre: "scikit-learn – KNeighborsClassifier"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.KNeighborsClassifier.html
defis:
  - affirmation: "KNN se passe de mise à l'échelle des variables."
    reponse: faux
    explication: "Il repose sur des distances."
    phrase: "Oublier la mise à l'échelle : la variable aux plus grands nombres décide seule des voisins."
  - affirmation: "Avec KNN, le choix de k change les prédictions."
    reponse: vrai
    explication: "k règle le nombre de voisins consultés."
    phrase: "k petit : nerveux. k grand : lissé."
---

## Définition

**KNN** (k-nearest neighbors) prédit à partir des **k exemples les plus proches** du point à classer. Il ne construit pas de formule : il garde les exemples et mesure des distances.

## Analogie

Pour deviner le prix d'un appartement, regarder les quelques ventes les plus proches dans le quartier.

## En pratique

```python
from sklearn.neighbors import KNeighborsClassifier

X = [[1], [2], [3], [10], [11], [12]]
y = ["petit"] * 3 + ["grand"] * 3
knn = KNeighborsClassifier(n_neighbors=3)   # 3 voisins votent
knn.fit(X, y)
print(knn.predict([[9]]))                   # ['grand']
```

## Pièges courants

- Oublier la mise à l'échelle : la variable aux plus grands nombres décide seule des voisins.
- Prendre k = 1 par réflexe : un seul voisin bruité suffit à se tromper.

## À retenir

- Des voisins, une distance, un vote.
- k petit : nerveux. k grand : lissé.
