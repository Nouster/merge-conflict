---
mot: SOM
titre: "SOM (carte auto-organisatrice)"
niveau: 2
voir_aussi: [KMEANS, UMAP]
docs:
  - titre: "Wikipedia – Self-organizing map"
    url: https://en.wikipedia.org/wiki/Self-organizing_map
defis:
  - affirmation: "Les neurones voisins du gagnant sont aussi mis à jour."
    reponse: vrai
    explication: "C'est ce qui préserve les proximités."
    phrase: "Les voisins apprennent ensemble."
  - affirmation: "Une carte de ce type a besoin d'étiquettes pour apprendre."
    reponse: faux
    explication: "Elle est non supervisée."
    phrase: "Une **SOM** (self-organizing map) est une **grille de neurones** apprise sans étiquettes."
---

## Définition

Une **SOM** (self-organizing map) est une **grille de neurones** apprise sans étiquettes. Le neurone le plus proche d'une donnée se déplace vers elle, **avec ses voisins**, si bien que la carte conserve les proximités.

## Analogie

Ranger une bibliothèque sans catégories imposées : les livres qui se ressemblent finissent sur des étagères voisines.

## En pratique

```python
import numpy as np

rng = np.random.default_rng(0)
poids = rng.random((5, 3))              # 5 neurones alignés, 3 variables
for x in rng.random((200, 3)):
    g = np.argmin(np.linalg.norm(poids - x, axis=1))   # neurone gagnant
    h = np.exp(-((np.arange(5) - g) ** 2) / 2)         # voisinage
    poids += 0.1 * h[:, None] * (x - poids)
```

## Pièges courants

- Oublier de mettre les variables à la même échelle : normaliser avant l'apprentissage.
- Lire la distance sur la grille comme une distance réelle : consulter aussi les écarts entre poids voisins.

## À retenir

- Sans étiquettes, sur une grille.
- Les voisins apprennent ensemble.
