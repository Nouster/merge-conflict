---
mot: UMAP
titre: "UMAP"
niveau: 1
voir_aussi: [TSNE, MANIFOLD]
docs:
  - titre: "umap-learn – Documentation"
    url: https://umap-learn.readthedocs.io/en/latest/
defis:
  - affirmation: "Le paquet à installer pour UMAP s'appelle `umap-learn`."
    reponse: vrai
    explication: "L'import reste `umap`."
    phrase: "le bon s'appelle `umap-learn`"
  - affirmation: "Un dessin UMAP se lit comme une carte exacte."
    reponse: faux
    explication: "Il dépend des réglages."
    phrase: "Lire le dessin comme une carte exacte : faire varier `n_neighbors` avant de conclure."
---

## Définition

UMAP réduit la dimension en **conservant un graphe de voisinage** entre les points. Il est souvent rapide et peut projeter de nouveaux points.

## Analogie

Redessiner un réseau d'amis sur une feuille en gardant les proches ensemble.

## En pratique

```python
import numpy as np
import umap

X = np.random.default_rng(0).random((100, 10))
emb = umap.UMAP(n_neighbors=15, min_dist=0.1).fit_transform(X)
print(emb.shape)  # (100, 2)
```

## Pièges courants

- Installer le paquet `umap` par erreur : le bon s'appelle `umap-learn`.
- Lire le dessin comme une carte exacte : faire varier `n_neighbors` avant de conclure.

## À retenir

- Réduction de dimension non linéaire.
- `n_neighbors` : local ou global.
