---
mot: NMF
titre: "NMF (factorisation non négative)"
niveau: 3
voir_aussi: [SVD, PCA, LDA]
docs:
  - titre: "scikit-learn – NMF"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.NMF.html
defis:
  - affirmation: "La NMF refuse une matrice contenant des valeurs négatives."
    reponse: vrai
    explication: "La contrainte porte aussi sur l'entrée."
    phrase: "Entrée et facteurs non négatifs."
  - affirmation: "La NMF donne toujours la même solution quelle que soit l'initialisation."
    reponse: faux
    explication: "Le problème n'est pas convexe."
    phrase: "Croire la solution unique : elle dépend de l'initialisation, fixer la graine et comparer."
---

## Définition

La **NMF** approche une matrice positive par **le produit de deux matrices sans valeurs négatives**. Les composantes ne font que s'additionner, ce qui les rend souvent lisibles : des thèmes, des parties d'image.

## Analogie

Une recette : on ajoute des ingrédients en quantités positives, on n'en retire jamais.

## En pratique

```python
import numpy as np
from sklearn.decomposition import NMF

V = np.random.default_rng(0).random((6, 4))
m = NMF(n_components=2, init="nndsvda", max_iter=1000,
        random_state=0)
W = m.fit_transform(V)        # exemples x composantes
H = m.components_             # composantes x variables

print((W >= 0).all() and (H >= 0).all())  # True
```

## Pièges courants

- Lui donner des données centrées, donc négatives : utiliser des comptages ou des poids positifs comme TF-IDF.
- Croire la solution unique : elle dépend de l'initialisation, fixer la graine et comparer.

## À retenir

- Entrée et facteurs non négatifs.
- Le nombre de composantes se choisit.
- Lecture par parties, additive.
