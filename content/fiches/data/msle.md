---
mot: MSLE
titre: "MSLE"
niveau: 1
voir_aussi: [RMSLE, MAE]
docs:
  - titre: "scikit-learn – mean_squared_log_error"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.mean_squared_log_error.html
defis:
  - affirmation: "La MSLE convient à une cible qui prend des valeurs très négatives."
    reponse: faux
    explication: "Le logarithme ne le permet pas."
    phrase: "L'utiliser avec des valeurs négatives : la réserver aux cibles positives ou nulles."
  - affirmation: "La MSLE s'intéresse aux rapports entre réel et prédit plus qu'aux écarts bruts."
    reponse: vrai
    explication: "Le logarithme transforme les rapports en différences."
    phrase: "Erreurs relatives plutôt qu'absolues."
---

## Définition

La **MSLE** est l'erreur quadratique moyenne calculée **sur les logarithmes**. Elle compare des rapports : se tromper du simple au double compte presque autant sur 10 que sur 10 000.

## Analogie

Juger une hausse de salaire en pourcentage plutôt qu'en euros.

## En pratique

```python
from sklearn.metrics import mean_squared_log_error

reel = [10, 1000]
predit = [20, 2000]  # deux fois trop dans les deux cas
print(mean_squared_log_error(reel, predit))  # calcul sur log(1 + x)
```

## Pièges courants

- L'utiliser avec des valeurs négatives : la réserver aux cibles positives ou nulles.
- Lire le résultat dans l'unité de la cible : c'est une échelle logarithmique.

## À retenir

- Erreurs relatives plutôt qu'absolues.
- Sous-estimer coûte plus que surestimer.
