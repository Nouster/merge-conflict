---
mot: KENDALL
titre: "Tau de Kendall"
niveau: 2
voir_aussi: [MAD, EDA]
docs:
  - titre: "SciPy – kendalltau"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.kendalltau.html
defis:
  - affirmation: "Le tau de Kendall ne dépend que de l'ordre des valeurs."
    reponse: vrai
    explication: "Il compare des paires."
    phrase: "**comptant les paires rangées dans le même sens (concordantes) et en sens inverse**"
  - affirmation: "Un tau égal à 1 prouve une relation linéaire."
    reponse: faux
    explication: "Une relation croissante suffit."
    phrase: "Croire qu'un tau de 1 signifie un lien linéaire : il signale seulement un même ordre."
---

## Définition

Le tau de Kendall mesure l'accord entre deux classements en **comptant les paires rangées dans le même sens (concordantes) et en sens inverse**. Pearson cherche un lien linéaire sur les valeurs ; Spearman corrèle les rangs.

## Analogie

Deux critiques classent des films : pour chaque duo, sont-ils d'accord sur le meilleur ?

## En pratique

```python
from scipy.stats import kendalltau, pearsonr

x = [1, 2, 3, 4, 5]
y = [1, 4, 9, 16, 500]
print(kendalltau(x, y)[0])  # 1 : toutes les paires concordent
print(pearsonr(x, y)[0])    # < 1 : lien non linéaire
```

## Pièges courants

- Croire qu'un tau de 1 signifie un lien linéaire : il signale seulement un même ordre.
- Lire un tau proche de 0 comme une indépendance : une relation en U peut le donner.

## À retenir

- Paires concordantes contre discordantes.
- Ne regarde que l'ordre.
