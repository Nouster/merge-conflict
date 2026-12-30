---
mot: REDUNDANCY
titre: "Redundancy (redondance)"
niveau: 2
voir_aussi: [VIF, SFS, PARSIMONY]
docs:
  - titre: "Wikipedia – Minimum redundancy feature selection"
    url: https://en.wikipedia.org/wiki/Minimum_redundancy_feature_selection
defis:
  - affirmation: "Une variable très liée à la cible peut quand même être redondante."
    reponse: vrai
    explication: "Son information est déjà là."
    phrase: "Il y a redondance quand **une variable n'apporte presque rien de plus que celles déjà présentes**, même si elle est très liée à la cible."
  - affirmation: "Une corrélation linéaire suffit à repérer toute redondance."
    reponse: faux
    explication: "Le lien peut être courbe."
    phrase: "Ne regarder que la corrélation linéaire : deux variables peuvent se déduire l'une de l'autre par une courbe."
---

## Définition

Il y a redondance quand **une variable n'apporte presque rien de plus que celles déjà présentes**, même si elle est très liée à la cible. Elle alourdit le modèle et brouille l'interprétation.

## Analogie

Deux montres réglées l'une sur l'autre : la seconde ne renseigne pas mieux sur l'heure.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"celsius": [0, 10, 25],
                   "fahrenheit": [32, 50, 77],
                   "pluie": [3, 0, 1]})
print(df.corr().round(2))   # 1.0 entre les deux températures
```

## Pièges courants

- Garder toutes les variables bien liées à la cible : vérifier aussi qu'elles ne se répètent pas entre elles.
- Ne regarder que la corrélation linéaire : deux variables peuvent se déduire l'une de l'autre par une courbe.

## À retenir

- Pertinente ne veut pas dire nouvelle.
- Moins de doublons, modèle plus lisible.
