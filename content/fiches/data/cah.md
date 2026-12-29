---
mot: CAH
titre: "Classification ascendante hiérarchique (CAH)"
niveau: 1
voir_aussi: [SILHOUETTE, EUCLIDEAN, KNN]
docs:
  - titre: "SciPy – linkage"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.cluster.hierarchy.linkage.html
defis:
  - affirmation: "La CAH peut défaire une fusion déjà faite."
    reponse: faux
    explication: "Les fusions sont définitives."
    phrase: "Croire qu'une fusion peut être défaite : un mauvais regroupement reste jusqu'au bout."
  - affirmation: "La CAH fusionne les groupes les plus proches, étape par étape."
    reponse: vrai
    explication: "C'est le principe ascendant."
    phrase: "Du bas vers le haut."
---

## Définition

La **CAH** part de points isolés et **fusionne à chaque étape les deux groupes les plus proches**. On obtient un arbre qu'on coupe à la hauteur voulue.

## Analogie

Un arbre généalogique lu à l'envers : les petites familles se rejoignent en grandes.

## En pratique

```python
from sklearn.cluster import AgglomerativeClustering

X = [[1], [2], [10], [11]]
cah = AgglomerativeClustering(n_clusters=2, linkage="ward")
print(cah.fit_predict(X))   # deux groupes : {1, 2} et {10, 11}
```

## Pièges courants

- Croire qu'une fusion peut être défaite : un mauvais regroupement reste jusqu'au bout.
- La lancer sur des millions de points : la mémoire croît avec le carré de leur nombre.

## À retenir

- Du bas vers le haut.
- Le critère de fusion change le résultat.
