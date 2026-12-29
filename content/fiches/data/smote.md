---
mot: SMOTE
titre: "SMOTE"
niveau: 2
voir_aussi: [REBALANCE, DUPLICATE]
docs:
  - titre: "imbalanced-learn – SMOTE"
    url: https://imbalanced-learn.org/stable/references/generated/imblearn.over_sampling.SMOTE.html
defis:
  - affirmation: "SMOTE produit des points nouveaux plutôt que des copies."
    reponse: vrai
    explication: "Il interpole."
    phrase: "Contrairement à la duplication, il ne recopie pas les lignes."
  - affirmation: "SMOTE doit s'appliquer à tout le jeu avant la validation croisée."
    reponse: faux
    explication: "Des informations du test fuiraient."
    phrase: "Appliquer SMOTE avant la validation croisée : le placer dans le pipeline d'imblearn, sur chaque train."
---

## Définition

SMOTE (Synthetic Minority Over-sampling Technique) **crée de nouveaux exemples de la classe rare entre un exemple et l'un de ses voisins** de la même classe. Contrairement à la duplication, il ne recopie pas les lignes.

## Analogie

Entre deux recettes proches d'un même plat, on imagine une variante intermédiaire.

## En pratique

```python
from sklearn.datasets import make_classification
from imblearn.over_sampling import SMOTE

X, y = make_classification(n_samples=200, weights=[0.9], random_state=0)
X_new, y_new = SMOTE(k_neighbors=5, random_state=0).fit_resample(X, y)
print(sum(y), sum(y_new))  # la classe rare a grossi
```

## Pièges courants

- Appliquer SMOTE avant la validation croisée : le placer dans le pipeline d'imblearn, sur chaque train.
- Interpoler des codes de catégories : utiliser SMOTENC pour les données mixtes.

## À retenir

- Interpolation entre voisins minoritaires.
- Jamais sur le test.
