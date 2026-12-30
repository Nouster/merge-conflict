---
mot: TSNE
titre: "t-SNE"
niveau: 1
voir_aussi: [UMAP, PCA, MANIFOLD]
docs:
  - titre: "scikit-learn – t-SNE"
    url: https://scikit-learn.org/stable/modules/manifold.html#t-sne
defis:
  - affirmation: "t-SNE sert surtout à visualiser des données."
    reponse: vrai
    explication: "Il projette en 2D ou 3D."
    phrase: "Il sert à visualiser, pas à mesurer."
  - affirmation: "La distance entre deux îlots t-SNE est toujours significative."
    reponse: faux
    explication: "Elle ne l'est souvent pas."
    phrase: "seuls les voisinages sont fiables"
---

## Définition

t-SNE projette des données en 2D ou 3D en **préservant surtout les voisinages proches**. Il sert à visualiser, pas à mesurer.

## Analogie

Un plan de table : les amis sont côte à côte, mais la distance entre deux tables ne dit rien.

## En pratique

```python
import numpy as np
from sklearn.manifold import TSNE

X = np.random.default_rng(0).random((50, 5))
emb = TSNE(n_components=2, perplexity=10).fit_transform(X)  # 2D
print(emb.shape)
```

## Pièges courants

- Interpréter la distance entre les îlots : seuls les voisinages sont fiables.
- Juger sur un seul dessin : essayer plusieurs valeurs de `perplexity`.

## À retenir

- Outil de visualisation.
- Voisins préservés, distances globales douteuses.
