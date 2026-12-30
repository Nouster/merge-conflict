---
mot: BINS
titre: "Bins"
niveau: 2
voir_aussi: [PROFILING, MARGINAL]
docs:
  - titre: "pandas – cut"
    url: https://pandas.pydata.org/docs/reference/api/pandas.cut.html
defis:
  - affirmation: "Le choix des bins peut changer l'allure d'un histogramme."
    reponse: vrai
    explication: "Leur nombre décide des détails visibles."
    phrase: "Garder le nombre par défaut sans regarder : trop peu de bins lisse les creux, trop en ajoute du bruit ; essayer plusieurs valeurs."
  - affirmation: "`pd.cut` met le même nombre de valeurs dans chaque intervalle."
    reponse: faux
    explication: "C'est le rôle de `pd.qcut`."
    phrase: "Confondre largeur égale et effectif égal : `cut(x, 3)` fait trois largeurs égales, `qcut(x, 3)` trois effectifs proches."
---

## Définition

Les **bins** sont les **intervalles contigus qui découpent une variable numérique**, pour compter ou regrouper les valeurs. Une catégorie existe déjà dans les données ; un bin, lui, est une frontière que l'on choisit.

## Analogie

Des tranches d'âge dans un formulaire : on ne demande pas la date exacte, seulement la case.

## En pratique

```python
import pandas as pd

ages = pd.Series([4, 17, 25, 42, 70])
tranches = pd.cut(ages, bins=[0, 18, 65, 120])  # 3 intervalles
print(tranches.value_counts(sort=False))
```

## Pièges courants

- Garder le nombre par défaut sans regarder : trop peu de bins lisse les creux, trop en ajoute du bruit ; essayer plusieurs valeurs.
- Confondre largeur égale et effectif égal : `cut(x, 3)` fait trois largeurs égales, `qcut(x, 3)` trois effectifs proches.

## À retenir

- Des intervalles choisis, pas donnés.
- Leur nombre change la lecture.
