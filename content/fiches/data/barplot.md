---
mot: BARPLOT
titre: "barplot (Seaborn)"
niveau: 2
voir_aussi: [BAR, SEABORN]
docs:
  - titre: "seaborn – barplot"
    url: https://seaborn.pydata.org/generated/seaborn.barplot.html
defis:
  - affirmation: "Par défaut, barplot affiche une moyenne par groupe."
    reponse: vrai
    explication: "L'estimateur par défaut est la moyenne."
    phrase: "**résume une variable numérique par groupe**, avec une moyenne par défaut"
  - affirmation: "La hauteur d'un barplot est toujours la somme des valeurs."
    reponse: faux
    explication: "C'est une moyenne par défaut."
    phrase: "Lire la hauteur comme un total : c'est une moyenne, sauf si l'on change `estimator`."
---

## Définition

`sns.barplot` **résume une variable numérique par groupe**, avec une moyenne par défaut et une barre d'incertitude. `countplot`, lui, ne fait que compter les lignes, et `plt.bar` trace les hauteurs qu'on lui donne.

## Analogie

Le bulletin qui affiche la moyenne de chaque classe, pas la note de chaque élève.

## En pratique

```python
import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

df = pd.DataFrame({"jour": ["lun", "lun", "mar", "mar"], "build": [4, 6, 9, 11]})
sns.barplot(data=df, x="jour", y="build", estimator="mean")  # agrégat par jour
plt.show()
```

## Pièges courants

- Lire la hauteur comme un total : c'est une moyenne, sauf si l'on change `estimator`.
- Conclure sur la dispersion d'après la barre d'erreur : par défaut elle montre l'incertitude sur la moyenne, tracer un boxplot.

## À retenir

- Un agrégat par groupe.
- La distribution reste cachée.
