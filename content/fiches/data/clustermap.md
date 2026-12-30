---
mot: CLUSTERMAP
titre: "Clustermap"
niveau: 2
voir_aussi: [HEAT, KMEANS]
docs:
  - titre: "seaborn – clustermap"
    url: https://seaborn.pydata.org/generated/seaborn.clustermap.html
defis:
  - affirmation: "Les lignes ne restent pas forcément dans leur ordre initial."
    reponse: vrai
    explication: "La classification les réordonne."
    phrase: "L'ordre d'origine est modifié."
  - affirmation: "Les blocs visibles sont des groupes prouvés."
    reponse: faux
    explication: "Un autre lien peut changer le résultat."
    phrase: "Prendre les blocs pour des groupes prouvés : ils dépendent de la distance et du lien choisis."
---

## Définition

Un **clustermap** combine une heatmap et une **classification hiérarchique** : lignes et colonnes semblables sont **rapprochées**, et des dendrogrammes montrent les regroupements.

## Analogie

Ranger un tableau de notes pour placer côte à côte les élèves aux profils semblables et les matières qui vont ensemble.

## En pratique

```python
import numpy as np
import seaborn as sns

data = np.random.default_rng(0).random((8, 5))
g = sns.clustermap(data, standard_scale=1)  # colonnes mises à l'échelle puis triées
g.dendrogram_row.reordered_ind
```

## Pièges courants

- Laisser une variable de grande amplitude dominer : utiliser `standard_scale` ou `z_score`.
- Prendre les blocs pour des groupes prouvés : ils dépendent de la distance et du lien choisis.

## À retenir

- Heatmap plus dendrogrammes.
- L'ordre d'origine est modifié.
