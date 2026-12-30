---
mot: PCA
titre: "PCA, analyse en composantes principales"
niveau: 1
voir_aussi: [SVD, VARIANCE, LDA]
docs:
  - titre: "scikit-learn – Decomposing signals in components"
    url: https://scikit-learn.org/stable/modules/decomposition.html
defis:
  - affirmation: "La PCA ne se sert pas des étiquettes."
    reponse: vrai
    explication: "Elle ne regarde que les variables."
    phrase: "Elle n'utilise pas les étiquettes."
  - affirmation: "La PCA sélectionne les meilleures variables d'origine."
    reponse: faux
    explication: "Elle en fabrique des combinaisons."
    phrase: "Croire qu'elle choisit des variables existantes : ses axes mélangent les variables d'origine."
---

## Définition

La PCA **remplace des variables par quelques axes qui conservent le plus de variance**. Elle compresse les données et permet de les dessiner.

## Analogie

Photographier une chaise : on cherche l'angle qui montre le mieux sa forme sur une image plate.

## En pratique

```python
from sklearn.decomposition import PCA

X = [[1, 2], [2, 4.1], [3, 5.9]]
pca = PCA(n_components=1).fit(X)
print(pca.explained_variance_ratio_)  # part de variance gardée
```

## Pièges courants

- Oublier la mise à l'échelle : une variable en grandes unités domine les axes.
- Croire qu'elle choisit des variables existantes : ses axes mélangent les variables d'origine.

## À retenir

- Les axes sont classés par variance expliquée.
- Elle n'utilise pas les étiquettes.
