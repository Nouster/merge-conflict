---
mot: GMEAN
titre: "Moyenne géométrique (gmean)"
niveau: 3
voir_aussi: [FBETA, RECALL, TNR]
docs:
  - titre: "SciPy – gmean"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.gmean.html
defis:
  - affirmation: "Un seul zéro rend la moyenne géométrique nulle."
    reponse: vrai
    explication: "Le produit vaut alors zéro."
    phrase: "Un zéro annule tout."
  - affirmation: "La moyenne géométrique accepte sans souci des valeurs négatives."
    reponse: faux
    explication: "Elle suppose des valeurs positives."
    phrase: "L'appliquer à des valeurs négatives : elle n'a de sens que sur des valeurs positives."
---

## Définition

La **moyenne géométrique** est **la racine n-ième du produit de n valeurs positives**. Elle convient aux rapports et pénalise fort une valeur proche de zéro, d'où son usage sur des classes déséquilibrées.

## Analogie

Une chaîne dont la solidité dépend beaucoup de son maillon le plus faible.

## En pratique

```python
import numpy as np
from scipy.stats import gmean

# gains successifs : x2 puis x0,5 = retour au point de départ
print(np.mean([2, 0.5]))            # 1.25 (trompeur)
print(float(gmean([2, 0.5])))       # 1.0

# rappel de chaque classe
print(float(gmean([0.99, 0.01])))   # environ 0.1
```

## Pièges courants

- L'appliquer à des valeurs négatives : elle n'a de sens que sur des valeurs positives.
- Moyenner des taux de croissance avec la moyenne arithmétique : multiplier les facteurs puis prendre la racine.

## À retenir

- Produit puis racine.
- Un zéro annule tout.
- Utile pour équilibrer rappel et spécificité.
