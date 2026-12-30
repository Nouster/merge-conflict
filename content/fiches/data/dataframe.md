---
mot: DATAFRAME
titre: DataFrame (tableau de données)
niveau: 3
voir_aussi: [SERIES, DTYPE, CSV]
docs:
  - titre: pandas – DataFrame
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.html
defis:
  - affirmation: "Chaque colonne d'un DataFrame peut avoir son propre type."
    reponse: vrai
    explication: "C'est une différence avec un tableau NumPy simple."
    phrase: "Chaque colonne a son type."
  - affirmation: "`df[df.x > 0][\"y\"] = 1` modifie toujours `df`."
    reponse: faux
    explication: "L'écriture vise un objet intermédiaire."
    phrase: "Affecter après deux indexations enchaînées : `df` n'est pas modifié, utiliser `df.loc` en une fois."
---

## Définition

Un DataFrame est **un tableau en mémoire à lignes indexées et colonnes nommées**, chacune avec son type. C'est l'objet central de pandas pour charger, nettoyer, joindre et agréger.

## Analogie

Une feuille de calcul que l'on pilote par du code.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"ville": ["Lyon", "Nice", "Lyon"],
                   "vente": [10, 5, 7]})
df.loc[df["vente"] > 6, "top"] = True    # une seule indexation
print(df.groupby("ville")["vente"].sum())
print(df.dtypes)
```

## Pièges courants

- Affecter après deux indexations enchaînées : `df` n'est pas modifié, utiliser `df.loc` en une fois.
- Laisser pandas deviner les types à la lecture : des identifiants perdent leurs zéros, fixer `dtype`.

## À retenir

- Chaque colonne a son type.
- Penser en colonnes, pas en boucles.
