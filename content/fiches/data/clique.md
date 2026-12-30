---
mot: CLIQUE
titre: "CLIQUE"
niveau: 2
voir_aussi: [DBSCAN, DENSITY, CLUSTER]
docs:
  - titre: "Wikipedia – Clustering high-dimensional data"
    url: https://en.wikipedia.org/wiki/Clustering_high-dimensional_data
  - titre: "NetworkX – Clique"
    url: https://networkx.org/documentation/stable/reference/algorithms/clique.html
defis:
  - affirmation: "CLIQUE peut trouver des groupes visibles sur quelques variables seulement."
    reponse: vrai
    explication: "Il explore des sous-espaces."
    phrase: "Des groupes invisibles avec toutes les colonnes peuvent apparaître sur quelques-unes."
  - affirmation: "CLIQUE mesure le voisinage autour de chaque point, sans cases."
    reponse: faux
    explication: "C'est DBSCAN."
    phrase: "Confondre avec DBSCAN : CLIQUE compte dans des cases fixes, DBSCAN regarde le voisinage de chaque point."
---

## Définition

CLIQUE est un algorithme qui **découpe chaque dimension en intervalles et relie les cases denses, dans des sous-espaces des variables**. Des groupes invisibles avec toutes les colonnes peuvent apparaître sur quelques-unes. En théorie des graphes, une clique est un ensemble de sommets tous reliés deux à deux.

## Analogie

Chercher les quartiers animés en quadrillant la ville, critère après critère.

## En pratique

```python
from collections import Counter

points = [(1, 7), (1, 2), (2, 9), (2, 4), (8, 1), (9, 8)]
for dim in (0, 1):                       # une dimension à la fois
    cases = Counter(p[dim] // 3 for p in points)
    denses = [c for c, n in cases.items() if n >= 3]
    print(dim, denses)                   # cases assez peuplées
```

## Pièges courants

- Choisir la taille des cases et le seuil de densité au hasard : le résultat en dépend fortement, les faire varier.
- Confondre avec DBSCAN : CLIQUE compte dans des cases fixes, DBSCAN regarde le voisinage de chaque point.

## À retenir

- Grille, densité, sous-espaces.
- Pensé pour les données à nombreuses variables.
