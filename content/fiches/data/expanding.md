---
mot: EXPANDING
titre: Expanding (fenêtre croissante)
niveau: 3
voir_aussi: [ROLLING, EWM, LEAK]
docs:
  - titre: pandas – DataFrame.expanding
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.expanding.html
defis:
  - affirmation: "Une fenêtre croissante inclut toutes les lignes depuis le début."
    reponse: vrai
    explication: "Sa taille grandit à chaque ligne."
    phrase: "La fenêtre part du début et grandit à chaque ligne."
  - affirmation: "Sur une colonne cible, la moyenne cumulée brute est sans risque de fuite."
    reponse: faux
    explication: "La ligne courante y figure."
    phrase: "Créer une variable sans `shift(1)` : la ligne courante y entre, décaler avant de cumuler."
---

## Définition

Une fenêtre `expanding` calcule une statistique **sur toutes les observations depuis le début jusqu'à la ligne courante**. Contrairement à `rolling`, elle n'oublie jamais le passé.

## Analogie

La moyenne d'un élève depuis la rentrée, recalculée après chaque contrôle.

## En pratique

```python
import pandas as pd

ventes = pd.Series([10, 20, 60])
print(ventes.expanding().mean().tolist())  # [10.0, 15.0, 30.0]

passe = ventes.shift(1).expanding().mean()  # sans la ligne courante
print(passe.tolist())                       # [nan, 10.0, 15.0]
```

## Pièges courants

- Créer une variable sans `shift(1)` : la ligne courante y entre, décaler avant de cumuler.
- Cumuler sur un tableau non trié par date : le futur se glisse dans le passé, trier d'abord.

## À retenir

- La fenêtre part du début et grandit à chaque ligne.
- `rolling` a une taille fixe.
