---
mot: MANIFOLD
titre: "Manifold (variété)"
niveau: 1
voir_aussi: [ISOMAP, LLE, TSNE]
docs:
  - titre: "scikit-learn – Manifold learning"
    url: https://scikit-learn.org/stable/modules/manifold.html
defis:
  - affirmation: "Des données à 3 variables peuvent reposer sur une surface à 2 dimensions."
    reponse: vrai
    explication: "C'est le cas du swiss roll."
    phrase: "**surface de faible dimension, souvent courbe, cachée dans un espace plus grand**"
  - affirmation: "Une projection linéaire déroule toujours bien une forme enroulée."
    reponse: faux
    explication: "Elle l'écrase."
    phrase: "Utiliser une projection linéaire sur une forme enroulée : essayer une méthode de manifold learning."
---

## Définition

Un manifold est une **surface de faible dimension, souvent courbe, cachée dans un espace plus grand**. Beaucoup de données s'en approchent, ce qui permet de les « déplier ».

## Analogie

La surface de la Terre : courbe dans l'espace, mais une carte à deux dimensions suffit à se repérer.

## En pratique

```python
from sklearn.datasets import make_swiss_roll
from sklearn.manifold import Isomap

X, _ = make_swiss_roll(n_samples=300, random_state=0)
flat = Isomap(n_components=2).fit_transform(X)  # on déplie
print(flat.shape)
```

## Pièges courants

- Utiliser une projection linéaire sur une forme enroulée : essayer une méthode de manifold learning.
- Croire le dépliage fidèle partout : vérifier l'effet du nombre de voisins.

## À retenir

- Peu de dimensions réelles dans beaucoup de variables.
- Isomap, LLE et t-SNE exploitent cette idée.
