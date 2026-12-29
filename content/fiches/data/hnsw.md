---
mot: HNSW
titre: "HNSW"
niveau: 3
voir_aussi: [EMBED, RETRIEVE, KNN]
docs:
  - titre: "Malkov & Yashunin – HNSW"
    url: https://arxiv.org/abs/1603.09320
  - titre: "pgvector"
    url: https://github.com/pgvector/pgvector
defis:
  - affirmation: "HNSW cherche des voisins approchés en parcourant un graphe à plusieurs niveaux."
    reponse: vrai
    explication: "Les niveaux hauts font de grands sauts."
    phrase: "La recherche descend un graphe hiérarchique, des grands sauts vers le voisinage fin."
  - affirmation: "Un index HNSW renvoie toujours les voisins exacts."
    reponse: faux
    explication: "La recherche est approchée."
    phrase: "Attendre un résultat exact : la recherche est approchée, mesurez le rappel et augmentez ef_search si besoin."
---

## Définition

**HNSW** est **un index en graphe pour la recherche approchée de plus proches voisins**. La recherche descend un graphe hiérarchique, des grands sauts vers le voisinage fin.

## Analogie

Un voyage : autoroute d'abord, puis départementale, puis la rue exacte.

## En pratique

```python
import faiss
import numpy as np

x = np.random.rand(1000, 64).astype("float32")
index = faiss.IndexHNSWFlat(64, 32)  # 32 liens par nœud
index.add(x)
print(index.search(x[:1], 5)[1])
```

## Pièges courants

- Attendre un résultat exact : la recherche est approchée, mesurez le rappel et augmentez ef_search si besoin.
- Oublier la mémoire : le graphe et les vecteurs sont lourds, dimensionnez avant de charger.

## À retenir

- Graphe hiérarchique.
- Compromis rappel / vitesse.
