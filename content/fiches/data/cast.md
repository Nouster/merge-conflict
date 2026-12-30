---
mot: CAST
titre: "Cast (conversion de type)"
niveau: 2
voir_aussi: [DTYPE, CATEGORY, CLEAN]
docs:
  - titre: "pandas – DataFrame.astype"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.astype.html
defis:
  - affirmation: "Un cast peut modifier la valeur, pas seulement le type."
    reponse: vrai
    explication: "La partie décimale disparaît, par exemple."
    phrase: "Un cast change le type, parfois la valeur."
  - affirmation: "Caster un flottant en entier l'arrondit au plus proche."
    reponse: faux
    explication: "La conversion tronque vers zéro."
    phrase: "Croire qu'un cast en entier arrondit : il tronque vers zéro, appeler `round()` avant si besoin."
---

## Définition

Un **cast** est la **conversion explicite d'une valeur vers un autre type**. Il permet de calculer sur des nombres lus comme du texte, mais peut échouer ou perdre de l'information.

## Analogie

Changer des euros en pièces entières : les centimes qui ne rentrent pas sont perdus.

## En pratique

```python
import pandas as pd

s = pd.Series(["3", "8", "12"])
n = s.astype("int64")                 # cast : texte vers entier
pd.Series([2.9, -2.9]).astype(int)    # tronque : 2 et -2
pd.to_numeric(pd.Series(["5", "?"]), errors="coerce")  # "?" devient NaN
```

## Pièges courants

- Croire qu'un cast en entier arrondit : il tronque vers zéro, appeler `round()` avant si besoin.
- Caster une colonne sale avec `astype` : l'erreur est levée, nettoyer d'abord ou utiliser `to_numeric`.

## À retenir

- Un cast change le type, parfois la valeur.
- Vérifier les valeurs après conversion.
