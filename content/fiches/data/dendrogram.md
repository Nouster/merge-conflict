---
mot: DENDROGRAM
titre: "Dendrogramme"
niveau: 1
voir_aussi: [CAH, CLUSTER]
docs:
  - titre: "SciPy – dendrogram"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.cluster.hierarchy.dendrogram.html
defis:
  - affirmation: "Couper un dendrogramme à une hauteur donne des groupes."
    reponse: vrai
    explication: "La coupe sépare les branches."
    phrase: "On coupe à une hauteur pour obtenir des groupes."
  - affirmation: "La proximité horizontale de deux feuilles mesure leur ressemblance."
    reponse: faux
    explication: "C'est la hauteur de jonction."
    phrase: "c'est la hauteur des jonctions qui compte"
---

## Définition

Un dendrogramme est un **arbre qui retrace les fusions d'un clustering hiérarchique**. La hauteur de chaque jonction indique la distance entre les groupes réunis.

## Analogie

Un arbre généalogique : les proches se rejoignent tôt, les cousins éloignés tout en haut.

## En pratique

```python
from scipy.cluster.hierarchy import linkage, dendrogram

Z = linkage([[1], [2], [9], [10]], method="average")
tree = dendrogram(Z, no_plot=True)  # structure de l'arbre
print(tree["ivl"])
```

## Pièges courants

- Lire la proximité horizontale des feuilles : c'est la hauteur des jonctions qui compte.
- Tracer des milliers de feuilles : tronquer l'affichage avec `truncate_mode`.

## À retenir

- On coupe à une hauteur pour obtenir des groupes.
- La hauteur mesure l'éloignement.
