---
mot: VIF
titre: "VIF (facteur d'inflation de la variance)"
niveau: 2
voir_aussi: [REDUNDANCY, VAR, OLS]
docs:
  - titre: "statsmodels – variance_inflation_factor"
    url: https://www.statsmodels.org/stable/generated/statsmodels.stats.outliers_influence.variance_inflation_factor.html
defis:
  - affirmation: "Un VIF de 1 signale l'absence de colinéarité."
    reponse: vrai
    explication: "La variable n'est pas expliquée par les autres."
    phrase: "Il vaut 1 sans colinéarité."
  - affirmation: "La colinéarité se détecte entièrement avec les corrélations par paires."
    reponse: faux
    explication: "Plusieurs variables peuvent se combiner."
    phrase: "Chercher la colinéarité seulement par paires : une variable peut se déduire de plusieurs autres, le VIF le voit."
---

## Définition

Le VIF indique **combien la variance d'un coefficient est multipliée parce que sa variable se déduit des autres**. Il vaut 1 sans colinéarité. Des seuils d'alerte à 5 ou 10 sont des usages, pas des lois.

## Analogie

Deux témoins qui répètent la même histoire : impossible de savoir lequel apporte quoi.

## En pratique

```python
import numpy as np

rng = np.random.default_rng(0)
a = rng.normal(size=200)
b = a + rng.normal(scale=0.2, size=200)   # presque un doublon de a
r2 = np.corrcoef(a, b)[0, 1] ** 2         # R² à deux variables
print(1 / (1 - r2))                       # grand
```

## Pièges courants

- Chercher la colinéarité seulement par paires : une variable peut se déduire de plusieurs autres, le VIF le voit.
- Supprimer d'un coup toutes les variables au VIF élevé : en retirer une, puis recalculer.

## À retenir

- 1 : aucune inflation.
- Gêne l'interprétation plus que la prédiction.
