---
mot: PCT
titre: "pct (pourcentages dans pandas)"
niveau: 3
voir_aussi: [SERIES, SORT]
docs:
  - titre: "pandas – Series.pct_change"
    url: https://pandas.pydata.org/docs/reference/api/pandas.Series.pct_change.html
  - titre: "pandas – Series.rank"
    url: https://pandas.pydata.org/docs/reference/api/pandas.Series.rank.html
defis:
  - affirmation: "`pct_change` mesure la variation relative entre une valeur et la précédente."
    reponse: vrai
    explication: "0.1 signifie une hausse de 10 %."
    phrase: "`pct_change` compare chaque valeur à la précédente : la première donne donc `NaN`."
  - affirmation: "`pct_change` donne des valeurs à lire directement sur 100."
    reponse: faux
    explication: "Ce sont des fractions."
    phrase: "Afficher la fraction comme un pourcentage : multiplier par 100 ou formater avec `%`."
---

## Définition

`pct` abrège « pourcentage » : dans pandas, il désigne **une valeur relative, exprimée en fraction et non sur 100**. On le retrouve dans `pct_change` et `rank(pct=True)`.

## Analogie

Dire « un quart de plus » plutôt que « cinq euros de plus ».

## En pratique

```python
import pandas as pd

s = pd.Series([100, 110, 99])
print(s.pct_change())     # NaN, 0.10, -0.10 (fractions)
print(s.rank(pct=True))   # rang divisé par l'effectif
```

## Pièges courants

- Afficher la fraction comme un pourcentage : multiplier par 100 ou formater avec `%`.
- Comparer des variations sans trier par date : trier avant `pct_change`.

## À retenir

- Fraction, pas sur 100.
- `pct_change` compare chaque valeur à la précédente : la première donne donc `NaN`.
