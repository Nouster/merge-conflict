---
mot: WARD
titre: "Méthode de Ward"
niveau: 2
voir_aussi: [MIN, SCALER]
docs:
  - titre: "scikit-learn – Hierarchical clustering"
    url: https://scikit-learn.org/stable/modules/clustering.html
defis:
  - affirmation: "Le critère de Ward repose sur la distance euclidienne."
    reponse: vrai
    explication: "Il mesure une variance."
    phrase: "Utiliser une distance quelconque : ce critère repose sur la distance euclidienne."
  - affirmation: "Ward fusionne les groupes selon leurs deux points les plus proches."
    reponse: faux
    explication: "C'est le lien simple."
    phrase: "Le lien simple ne regarde au contraire que les points les plus proches."
---

## Définition

Le critère de **Ward** fusionne, dans un clustering hiérarchique, **les deux groupes qui augmentent le moins la variance interne**. Le lien simple ne regarde au contraire que les points les plus proches.

## Analogie

Réunir les deux tablées dont la fusion crée le moins de disparité.

## En pratique

```python
from sklearn.cluster import AgglomerativeClustering

X = [[0, 0], [0, 1], [5, 5], [5, 6]]
model = AgglomerativeClustering(n_clusters=2, linkage="ward")
print(model.fit_predict(X))  # deux groupes compacts
```

## Pièges courants

- Utiliser une distance quelconque : ce critère repose sur la distance euclidienne.
- Oublier la mise à l'échelle : la variable aux grands nombres domine ; standardiser.

## À retenir

- Minimise la variance ajoutée.
- Favorise des groupes compacts.
