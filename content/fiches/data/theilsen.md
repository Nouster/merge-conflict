---
mot: THEILSEN
titre: "Theil-Sen"
niveau: 1
voir_aussi: [OLS, OUTLIER, SLOPE]
docs:
  - titre: "scikit-learn – Theil-Sen estimator"
    url: https://scikit-learn.org/stable/modules/linear_model.html#theil-sen-estimator-generalized-median-based-estimator
defis:
  - affirmation: "Theil-Sen résiste mieux aux valeurs aberrantes qu'OLS."
    reponse: vrai
    explication: "La médiane ignore les extrêmes."
    phrase: "Elle résiste bien aux valeurs aberrantes."
  - affirmation: "Theil-Sen reste robuste quel que soit le nombre de points aberrants."
    reponse: faux
    explication: "Elle a une limite."
    phrase: "avec trop de points aberrants, elle cède aussi"
---

## Définition

Theil-Sen est une régression qui s'appuie sur la **médiane des pentes entre paires de points**. Elle résiste bien aux valeurs aberrantes.

## Analogie

Demander la pente à beaucoup de témoins et retenir l'avis du milieu, pas celui du plus bruyant.

## En pratique

```python
from sklearn.linear_model import TheilSenRegressor

X = [[1], [2], [3], [4], [5]]
y = [2, 4, 6, 8, 100]      # un point aberrant
model = TheilSenRegressor(random_state=0).fit(X, y)
print(model.coef_)  # pente peu perturbée
```

## Pièges courants

- Croire la méthode insensible à tout : avec trop de points aberrants, elle cède aussi.
- L'employer sur de très nombreuses variables : elle y perd sa robustesse et devient coûteuse.

## À retenir

- Médiane des pentes.
- Robuste, pour peu de variables.
