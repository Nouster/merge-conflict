---
mot: PVALUE
titre: "p-value"
niveau: 2
voir_aussi: [EFFECT, STUDENT, TUKEY]
docs:
  - titre: "SciPy – scipy.stats.ttest_ind"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_ind.html
defis:
  - affirmation: "Une p-value ne mesure pas l'ampleur d'un écart."
    reponse: vrai
    explication: "Il faut une taille d'effet pour cela."
    phrase: "Elle ne mesure pas la taille de l'écart."
  - affirmation: "Une p-value de 0,03 donne 3 % de chances que H0 soit vraie."
    reponse: faux
    explication: "Elle est calculée en supposant H0 vraie."
    phrase: "Lire 0,03 comme 3 % de chances que H0 soit vraie : la probabilité porte sur les données, pas sur H0."
---

## Définition

La **p-value** est la probabilité, **en supposant l'hypothèse nulle vraie**, d'observer un écart au moins aussi extrême. Petite, elle dit que les données sont **peu compatibles** avec cette hypothèse.

## Analogie

Un dé censé être équilibré donne dix six d'affilée : ce serait très rare s'il l'était, donc on doute.

## En pratique

```python
from scipy import stats

a = [5.1, 4.9, 5.0, 5.2]
b = [5.6, 5.8, 5.5, 5.7]
res = stats.ttest_ind(a, b)
res.pvalue   # petite : écart peu compatible avec H0
```

## Pièges courants

- Lire 0,03 comme 3 % de chances que H0 soit vraie : la probabilité porte sur les données, pas sur H0.
- Tester vingt idées et n'annoncer que la gagnante : corriger pour les comparaisons multiples.

## À retenir

- Calculée en supposant H0.
- Elle ne mesure pas la taille de l'écart.
