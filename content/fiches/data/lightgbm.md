---
mot: LIGHTGBM
titre: LightGBM
niveau: 2
voir_aussi: [XGBOOST, CATBOOST, GBM]
docs:
  - titre: LightGBM – Features
    url: https://lightgbm.readthedocs.io/en/stable/Features.html
defis:
  - affirmation: "Avec LightGBM, le nombre de feuilles gouverne la complexité."
    reponse: vrai
    explication: "La croissance se fait feuille par feuille."
    phrase: "Ne limiter que `max_depth` : la complexité dépend d'abord de `num_leaves`, régler les deux."
  - affirmation: "LightGBM complète chaque niveau de l'arbre avant de descendre."
    reponse: faux
    explication: "Il choisit la meilleure feuille."
    phrase: "Elle vise la vitesse, au lieu de compléter chaque niveau de l'arbre."
---

## Définition

LightGBM est une bibliothèque de gradient boosting qui **range les valeurs en histogrammes et développe en priorité la feuille qui réduit le plus la perte**. Elle vise la vitesse, au lieu de compléter chaque niveau de l'arbre.

## Analogie

Un chantier qui renforce toujours le point le plus faible plutôt que de monter étage par étage.

## En pratique

```python
from lightgbm import LGBMClassifier
from sklearn.datasets import load_breast_cancer

X, y = load_breast_cancer(return_X_y=True)
modele = LGBMClassifier(
    num_leaves=15,         # réglage central de la complexité
    min_child_samples=20,  # évite les feuilles minuscules
    verbose=-1,
).fit(X, y)
print(modele.score(X, y))
```

## Pièges courants

- Ne limiter que `max_depth` : la complexité dépend d'abord de `num_leaves`, régler les deux.
- Laisser beaucoup de feuilles sur peu de données : il surapprend, augmenter `min_child_samples`.

## À retenir

- Croissance par feuille.
- `num_leaves` avant tout.
