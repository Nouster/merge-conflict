---
mot: OMP
titre: "OMP (Orthogonal Matching Pursuit)"
niveau: 1
voir_aussi: [LASSO, OLS]
docs:
  - titre: "scikit-learn – Orthogonal Matching Pursuit"
    url: https://scikit-learn.org/stable/modules/linear_model.html#orthogonal-matching-pursuit-omp
defis:
  - affirmation: "OMP produit un modèle avec peu de variables."
    reponse: vrai
    explication: "Il les ajoute une à une."
    phrase: "On obtient un modèle parcimonieux."
  - affirmation: "OMP trouve toujours la meilleure combinaison de variables."
    reponse: faux
    explication: "Il est glouton."
    phrase: "il peut rater la meilleure combinaison"
---

## Définition

OMP construit un modèle linéaire en **ajoutant à chaque étape la variable la plus utile**, puis réajuste les coefficients. On obtient un modèle parcimonieux.

## Analogie

Faire sa valise en prenant d'abord l'objet le plus indispensable, puis le suivant.

## En pratique

```python
from sklearn.linear_model import OrthogonalMatchingPursuit

X = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0]]
y = [3, 0, 0, 3]
omp = OrthogonalMatchingPursuit(n_nonzero_coefs=1).fit(X, y)
print(omp.coef_)  # une seule variable gardée
```

## Pièges courants

- Croire le choix glouton optimal : il peut rater la meilleure combinaison.
- Comparer des variables d'échelles très différentes : les mettre à la même échelle.

## À retenir

- Sélection pas à pas.
- Peu de coefficients non nuls.
