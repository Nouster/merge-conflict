---
mot: GLM
titre: GLM (modèle linéaire généralisé)
niveau: 3
voir_aussi: [LOGIT, POISSON, OLS]
docs:
  - titre: statsmodels – Generalized Linear Models
    url: https://www.statsmodels.org/stable/glm.html
defis:
  - affirmation: "La régression logistique est un cas particulier de GLM."
    reponse: vrai
    explication: "Famille binomiale, lien logit."
    phrase: "La logistique est un GLM de famille binomiale."
  - affirmation: "Un GLM impose que la réponse suive une loi normale."
    reponse: faux
    explication: "La famille se choisit."
    phrase: "Traiter un comptage avec la famille gaussienne : des prédictions négatives peuvent apparaître, choisir Poisson."
---

## Définition

Un GLM **étend la régression linéaire à d'autres types de réponses** : un prédicteur linéaire est relié à la moyenne par une fonction de lien, et une famille de lois décrit le bruit.

## Analogie

Le même moteur avec des adaptateurs différents selon la prise : oui/non, comptage, montant.

## En pratique

```python
import numpy as np
import statsmodels.api as sm

x = np.array([0, 1, 2, 3, 4])
y = np.array([1, 2, 4, 7, 12])          # des comptages
X = sm.add_constant(x)
modele = sm.GLM(y, X, family=sm.families.Poisson()).fit()
print(modele.params)
```

## Pièges courants

- Traiter un comptage avec la famille gaussienne : des prédictions négatives peuvent apparaître, choisir Poisson.
- Oublier la constante avec `sm.GLM` : le modèle n'a pas d'ordonnée à l'origine, ajouter `sm.add_constant`.

## À retenir

- La logistique est un GLM de famille binomiale.
- Famille pour le bruit, lien pour la moyenne.
