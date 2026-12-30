---
mot: WCSS
titre: "WCSS (within-cluster sum of squares)"
niveau: 2
voir_aussi: [INERTIA, SSW, CENTROID]
docs:
  - titre: "scikit-learn – K-means"
    url: https://scikit-learn.org/stable/modules/clustering.html#k-means
defis:
  - affirmation: "La WCSS diminue en général quand on ajoute des groupes."
    reponse: vrai
    explication: "D'où la recherche d'un coude."
    phrase: "Choisir le k qui la minimise : elle baisse presque toujours quand k augmente, chercher plutôt le coude ou un autre indice."
  - affirmation: "La WCSS mesure la distance entre les groupes."
    reponse: faux
    explication: "Elle mesure la compacité interne."
    phrase: "La WCSS **additionne les carrés des distances entre chaque point et le centre de son groupe**."
---

## Définition

La WCSS **additionne les carrés des distances entre chaque point et le centre de son groupe**. Elle mesure la compacité : k-means cherche à la réduire, et scikit-learn l'appelle `inertia_`.

## Analogie

La fatigue totale de coureurs qui rejoignent chacun leur point de rendez-vous, les longs trajets pesant bien plus.

## En pratique

```python
from sklearn.cluster import KMeans

X = [[1], [2], [3], [10], [11], [12]]
for k in (1, 2, 3):
    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)
    print(k, km.inertia_)   # chute forte puis faible : le coude
```

## Pièges courants

- Choisir le k qui la minimise : elle baisse presque toujours quand k augmente, chercher plutôt le coude ou un autre indice.
- La calculer sans mettre les variables à l'échelle : la plus grande unité domine les distances.

## À retenir

- Petite : groupes compacts.
- Décroît quand k augmente.
