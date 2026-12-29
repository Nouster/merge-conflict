---
mot: RELIABILITY
titre: "Reliability diagram (diagramme de fiabilité)"
niveau: 3
voir_aussi: [ECE, BRIER, PREDICTION]
docs:
  - titre: "scikit-learn – Probability calibration"
    url: https://scikit-learn.org/stable/modules/calibration.html
defis:
  - affirmation: "Un modèle peut bien classer et rester mal calibré."
    reponse: vrai
    explication: "Classement et probabilités sont deux qualités."
    phrase: "Croire qu'un bon AUC garantit des probabilités justes : il ne juge que le classement."
  - affirmation: "Une courbe parfaitement calibrée est horizontale."
    reponse: faux
    explication: "Elle suit la diagonale."
    phrase: "La diagonale est l'idéal."
---

## Définition

Le diagramme de **fiabilité** **compare les probabilités annoncées à la fréquence réellement observée**, tranche par tranche. Un modèle bien calibré suit la diagonale.

## Analogie

Vérifier un prévisionniste : parmi les jours annoncés à 70 %, a-t-il plu environ 7 fois sur 10 ?

## En pratique

```python
import numpy as np
from sklearn.calibration import calibration_curve

rng = np.random.default_rng(0)
p = rng.random(5000)
y = rng.random(5000) < p**2          # annonce trop haut

vrai, annonce = calibration_curve(
    y, p, n_bins=5, strategy="uniform")
print(np.round(annonce - vrai, 2))   # écart à la diagonale
```

## Pièges courants

- Croire qu'un bon AUC garantit des probabilités justes : il ne juge que le classement.
- Calibrer sur les données d'entraînement : réserver des données ou utiliser la validation croisée.

## À retenir

- Axe x : annoncé ; axe y : observé.
- La diagonale est l'idéal.
- ECE résume l'écart en un nombre.
