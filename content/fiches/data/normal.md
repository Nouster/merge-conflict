---
mot: NORMAL
titre: "Loi normale"
niveau: 1
voir_aussi: [POISSON, VARIANCE, TWEEDIE]
docs:
  - titre: "NumPy – random.Generator.normal"
    url: https://numpy.org/doc/stable/reference/random/generated/numpy.random.Generator.normal.html
defis:
  - affirmation: "Deux paramètres suffisent à décrire une loi normale."
    reponse: vrai
    explication: "La moyenne et l'écart-type la fixent entièrement."
    phrase: "Deux paramètres : moyenne et écart-type."
  - affirmation: "Mettre des données à l'échelle les rend normales."
    reponse: faux
    explication: "La forme de la distribution ne change pas."
    phrase: "Confondre « normal » et « normalisé » : mettre à l'échelle des données ne change pas la forme de leur distribution."
---

## Définition

La **loi normale est une courbe en cloche, fixée par sa moyenne et son écart-type**. Elle apparaît souvent quand une mesure résulte de nombreux petits effets qui s'additionnent.

## Analogie

Les tailles dans une foule d'adultes : beaucoup près du milieu, très peu aux extrêmes.

## En pratique

```python
import numpy as np

rng = np.random.default_rng(0)
tailles = rng.normal(loc=170, scale=10, size=1000)  # moyenne 170, écart-type 10
print(tailles.mean(), tailles.std())
```

## Pièges courants

- Supposer que toute donnée suit cette cloche : revenus et durées sont souvent très asymétriques, il faut regarder l'histogramme.
- Confondre « normal » et « normalisé » : mettre à l'échelle des données ne change pas la forme de leur distribution.

## À retenir

- Deux paramètres : moyenne et écart-type.
- Environ 95 % des valeurs sont à moins de deux écarts-types de la moyenne.
