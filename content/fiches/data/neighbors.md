---
mot: NEIGHBORS
titre: "neighbors (plus proches voisins)"
niveau: 3
voir_aussi: [KNN, DISTANCE, HNSW]
docs:
  - titre: "scikit-learn – Nearest Neighbors"
    url: https://scikit-learn.org/stable/modules/neighbors.html
defis:
  - affirmation: "Avec les plus proches voisins, le coût se concentre à la prédiction."
    reponse: vrai
    explication: "Chaque requête fait la recherche."
    phrase: "Le coût se paie à la prédiction."
  - affirmation: "L'échelle des variables est sans effet sur les voisins trouvés."
    reponse: faux
    explication: "La distance en dépend."
    phrase: "Oublier la mise à l'échelle : la variable aux grandes valeurs domine la distance."
---

## Définition

Le module `neighbors` regroupe les méthodes qui **répondent à partir des exemples les plus proches** du point demandé. L'entraînement est léger, mais chaque requête doit chercher parmi les données.

## Analogie

Choisir un restaurant en demandant à ses voisins de palier les plus semblables à soi.

## En pratique

```python
import numpy as np
from sklearn.neighbors import NearestNeighbors

X = np.array([[0.0], [1.0], [5.0], [6.0]])
nn = NearestNeighbors(n_neighbors=2).fit(X)   # indexe les points

dist, idx = nn.kneighbors([[5.2]])
print(idx)                                    # [[2 3]]
```

## Pièges courants

- Oublier la mise à l'échelle : la variable aux grandes valeurs domine la distance.
- Ne mesurer que la durée d'entraînement : tester la latence des requêtes avec le volume réel.

## À retenir

- La distance choisie définit « proche ».
- Le coût se paie à la prédiction.
- Un index approché accélère les grands volumes.
