---
mot: ISIN
titre: isin (test d'appartenance)
niveau: 3
voir_aussi: [DATAFRAME, DUPE, LEAK]
docs:
  - titre: pandas – Series.isin
    url: https://pandas.pydata.org/docs/reference/api/pandas.Series.isin.html
defis:
  - affirmation: "`~` devant le masque de `isin` garde les lignes absentes de la liste."
    reponse: vrai
    explication: "`~` inverse un masque booléen."
    phrase: "`~` inverse le masque : on garde ce qui est absent de la liste."
  - affirmation: "`isin` accepte une chaîne seule comme liste de valeurs."
    reponse: faux
    explication: "pandas lève une TypeError."
    phrase: "Passer une chaîne seule à `isin` : pandas lève une erreur, écrire `[\"FR\"]`."
---

## Définition

`isin` indique, **pour chaque élément, s'il figure dans un ensemble de valeurs**. Elle renvoie un masque booléen qui sert à filtrer, par exemple pour écarter du test les identifiants déjà vus à l'entraînement.

## Analogie

Le videur qui vérifie chaque nom sur la liste des invités.

## En pratique

```python
import pandas as pd

train = pd.DataFrame({"uid": [1, 2, 3]})
test = pd.DataFrame({"uid": [3, 4, 5]})

vus = test["uid"].isin(train["uid"])   # masque booléen
propre = test[~vus]
print(propre["uid"].tolist())          # [4, 5]
```

## Pièges courants

- Passer une chaîne seule à `isin` : pandas lève une erreur, écrire `["FR"]`.
- Enchaîner des `==` reliés par `or` sur une colonne : cela échoue, utiliser `isin` avec la liste.

## À retenir

- Un masque booléen, un par ligne.
- `~` inverse le masque : on garde ce qui est absent de la liste.
