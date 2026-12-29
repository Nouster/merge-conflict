---
mot: SMAPE
titre: "SMAPE"
niveau: 1
voir_aussi: [MAPE, MAE]
docs:
  - titre: "Wikipedia – Symmetric mean absolute percentage error"
    url: https://en.wikipedia.org/wiki/Symmetric_mean_absolute_percentage_error
defis:
  - affirmation: "Toutes les bibliothèques calculent la SMAPE avec la même formule."
    reponse: faux
    explication: "Plusieurs variantes circulent."
    phrase: "Comparer deux SMAPE calculées avec des formules différentes : vérifier la définition utilisée."
  - affirmation: "Le dénominateur de la SMAPE utilise à la fois le réel et le prédit."
    reponse: vrai
    explication: "C'est ce qui la distingue de la MAPE."
    phrase: "Erreur relative à la moyenne des deux valeurs."
---

## Définition

La **SMAPE** exprime l'erreur **en pourcentage de la moyenne entre le réel et le prédit**. Elle évite qu'un réel minuscule, seul au dénominateur, fasse exploser le score.

## Analogie

Juger un écart de prix par rapport au milieu des deux estimations.

## En pratique

```python
import numpy as np

reel, predit = np.array([100, 2]), np.array([110, 4])
base = (np.abs(reel) + np.abs(predit)) / 2
print(100 * np.mean(np.abs(reel - predit) / base))  # en %
```

## Pièges courants

- Comparer deux SMAPE calculées avec des formules différentes : vérifier la définition utilisée.
- L'appliquer quand réel et prédit valent zéro : traiter ce cas avant la division.

## À retenir

- Erreur relative à la moyenne des deux valeurs.
- Plusieurs variantes existent.
