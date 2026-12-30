---
mot: EER
titre: "EER (taux d'égale erreur)"
niveau: 1
voir_aussi: [DET, THRESHOLD]
docs:
  - titre: "scikit-learn – det_curve"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.det_curve.html
defis:
  - affirmation: "En production, le meilleur seuil est toujours celui de l'EER."
    reponse: faux
    explication: "Cela dépend du coût des erreurs."
    phrase: "Déployer au seuil de l'EER par défaut : choisir le seuil selon le coût de chaque erreur."
  - affirmation: "Un EER plus bas indique un système qui sépare mieux."
    reponse: vrai
    explication: "Les deux erreurs sont plus faibles à l'équilibre."
    phrase: "Croire qu'un EER élevé est bon signe : plus il est bas, mieux le système sépare."
---

## Définition

L'**EER** est le taux d'erreur au seuil où **les fausses acceptations égalent les faux rejets**. Il résume un système de vérification en un seul nombre, pour le comparer à un autre.

## Analogie

Un videur réglé pour refouler à tort autant d'habitués qu'il laisse entrer d'intrus.

## En pratique

```python
import numpy as np
from sklearn.metrics import det_curve

y, score = [0, 0, 1, 0, 1, 1], [.1, .3, .4, .6, .7, .9]
fpr, fnr, _ = det_curve(y, score)
i = np.argmin(np.abs(fpr - fnr))  # là où les deux taux se croisent
print((fpr[i] + fnr[i]) / 2)
```

## Pièges courants

- Déployer au seuil de l'EER par défaut : choisir le seuil selon le coût de chaque erreur.
- Croire qu'un EER élevé est bon signe : plus il est bas, mieux le système sépare.

## À retenir

- Deux erreurs égales, un seul chiffre.
- Sert à comparer, pas forcément à régler.
