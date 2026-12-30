---
mot: LLE
titre: "Locally Linear Embedding (LLE)"
niveau: 1
voir_aussi: [SVD, KNN, EUCLIDEAN]
docs:
  - titre: "scikit-learn – LocallyLinearEmbedding"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.manifold.LocallyLinearEmbedding.html
defis:
  - affirmation: "LLE conserve fidèlement toutes les grandes distances."
    reponse: faux
    explication: "Seul le local est préservé."
    phrase: "Lire les distances lointaines sur le résultat : seuls les voisinages sont préservés."
  - affirmation: "LLE s'appuie sur les voisins de chaque point."
    reponse: vrai
    explication: "C'est sa base."
    phrase: "Préserve la structure locale."
---

## Définition

**LLE** réduit le nombre de dimensions en **préservant la façon dont chaque point se reconstruit à partir de ses voisins**. Il peut ainsi déplier des données courbées.

## Analogie

Déplier une carte froissée en gardant les voisins de chaque ville.

## En pratique

```python
from sklearn.datasets import make_swiss_roll
from sklearn.manifold import LocallyLinearEmbedding

X, _ = make_swiss_roll(n_samples=200, random_state=0)       # 3 dimensions
lle = LocallyLinearEmbedding(n_neighbors=10, n_components=2)
print(lle.fit_transform(X).shape)                           # (200, 2)
```

## Pièges courants

- Lire les distances lointaines sur le résultat : seuls les voisinages sont préservés.
- Prendre le nombre de voisins au hasard : en essayer plusieurs, le dessin change beaucoup.

## À retenir

- Préserve la structure locale.
- Réduction non linéaire.
