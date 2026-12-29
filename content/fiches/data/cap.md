---
mot: CAP
titre: "Plafonnement"
niveau: 3
voir_aussi: [OUTLIER, TRIM, QUARTILE]
docs:
  - titre: "pandas – Series.clip"
    url: https://pandas.pydata.org/docs/reference/api/pandas.Series.clip.html
defis:
  - affirmation: "Plafonner conserve les lignes en ramenant les valeurs extrêmes à un seuil."
    reponse: vrai
    explication: "Contrairement à la suppression, aucune ligne ne disparaît."
    phrase: "Toute valeur au-delà du seuil est ramenée au seuil, sans supprimer la ligne."
  - affirmation: "Le seuil peut être calculé sur l'ensemble train et test."
    reponse: faux
    explication: "Cela fait fuiter de l'information du test."
    phrase: "Calculer le seuil sur toutes les données : l'information du test fuit, calculez-le sur le train seul."
---

## Définition

**Plafonner** (cap), c'est **borner les valeurs extrêmes à un maximum choisi**. Toute valeur au-delà du seuil est ramenée au seuil, sans supprimer la ligne.

## Analogie

Le limiteur de vitesse : la voiture reste sur la route, elle ne dépasse simplement pas.

## En pratique

```python
import pandas as pd

train = pd.Series([10, 12, 11, 13, 500])
cap = train.quantile(0.8)     # seuil appris sur le train
print(train.clip(upper=cap))  # les lignes restent
```

## Pièges courants

- Calculer le seuil sur toutes les données : l'information du test fuit, calculez-le sur le train seul.
- Plafonner sans regarder : un extrême peut être une vraie fraude, inspectez avant de borner.

## À retenir

- Borner sans supprimer.
- Seuil appris sur le train.
