---
mot: LINKAGE
titre: "Linkage (critère d'agrégation)"
niveau: 3
voir_aussi: [DENDROGRAM, WARD, CAH]
docs:
  - titre: "scikit-learn – AgglomerativeClustering"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.cluster.AgglomerativeClustering.html
defis:
  - affirmation: "Le linkage définit la distance entre deux groupes."
    reponse: vrai
    explication: "C'est lui qui choisit la fusion."
    phrase: "Le linkage est **la règle qui mesure la distance entre deux groupes**, et décide lesquels fusionner."
  - affirmation: "Changer de linkage ne modifie jamais les groupes obtenus."
    reponse: faux
    explication: "Le résultat peut beaucoup changer."
    phrase: "Garder le critère par défaut sans regarder : les groupes peuvent changer du tout au tout, comparez plusieurs critères sur le dendrogramme."
---

## Définition

Le linkage est **la règle qui mesure la distance entre deux groupes**, et décide lesquels fusionner. Plus proche voisin, plus lointain, moyenne ou Ward donnent des formes de clusters différentes.

## Analogie

Pour dire si deux villages sont proches : on peut prendre les deux maisons les plus voisines, ou les plus éloignées.

## En pratique

```python
import numpy as np
from sklearn.cluster import AgglomerativeClustering

X = np.array([[0.0], [1.0], [2.0], [3.0], [4.0], [5.0], [7.0]])
for critere in ("single", "ward"):
    modele = AgglomerativeClustering(n_clusters=2, linkage=critere)
    print(critere, modele.fit_predict(X))
```

## Pièges courants

- Garder le critère par défaut sans regarder : les groupes peuvent changer du tout au tout, comparez plusieurs critères sur le dendrogramme.
- Utiliser Ward avec une distance quelconque : il suppose la distance euclidienne.

## À retenir

- Distance entre groupes.
- Le critère façonne les clusters.
