---
mot: LOC
titre: "loc"
niveau: 3
voir_aussi: [DATAFRAME, ASSIGN, WHERE]
docs:
  - titre: "pandas – DataFrame.loc"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.loc.html
defis:
  - affirmation: "Avec loc, la borne de fin d'une tranche d'étiquettes est incluse."
    reponse: vrai
    explication: "C'est une différence avec les tranches Python."
    phrase: "Avec loc, la tranche \"a\":\"c\" contient aussi c."
  - affirmation: "Chaîner df[masque][\"col\"] = 0 modifie à coup sûr le DataFrame d'origine."
    reponse: faux
    explication: "L'affectation peut ne toucher qu'une copie."
    phrase: "Écrire df[masque][\"col\"] = 0 : une copie peut être modifiée, passez par df.loc[masque, \"col\"] = 0."
---

## Définition

L'accesseur **loc** sélectionne **des lignes et des colonnes par étiquette** ou par masque booléen. Avec loc, la tranche "a":"c" contient aussi c.

## Analogie

Un annuaire : on cherche par nom, pas par numéro de page.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"age": [20, 40], "nom": ["Ana", "Bo"]})
df.loc[df["age"] > 30, "nom"] = "senior"  # masque + colonne
print(df)
```

## Pièges courants

- Écrire df[masque]["col"] = 0 : une copie peut être modifiée, passez par df.loc[masque, "col"] = 0.
- Confondre loc et iloc : le premier lit des étiquettes, le second des positions.

## À retenir

- Étiquettes et masques.
- Une seule opération pour affecter.
