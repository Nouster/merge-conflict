---
mot: ITERROWS
titre: iterrows (parcours ligne à ligne)
niveau: 3
voir_aussi: [DATAFRAME, BROADCAST, WHERE]
docs:
  - titre: pandas – DataFrame.iterrows
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.iterrows.html
defis:
  - affirmation: "`iterrows` fournit chaque ligne sous forme de Series."
    reponse: vrai
    explication: "Avec son index."
    phrase: "Chaque tour donne un couple (index, Series)."
  - affirmation: "Modifier la ligne reçue dans la boucle met toujours à jour le tableau."
    reponse: faux
    explication: "La Series peut être une copie."
    phrase: "Écrire dans la ligne reçue : le tableau n'est pas garanti modifié, affecter la colonne entière."
---

## Définition

`iterrows` **parcourt un tableau pandas ligne par ligne**. C'est pratique pour déboguer, mais bien plus lent qu'une opération sur des colonnes entières.

## Analogie

Recopier un registre à la main, ligne après ligne, au lieu de le photocopier.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"prix": [10.0, 20.0], "qte": [1, 3]})

for i, ligne in df.iterrows():          # lent
    print(i, ligne["prix"] * ligne["qte"])

df["total"] = df["prix"] * df["qte"]    # vectorisé
print(df["total"].tolist())
```

## Pièges courants

- Écrire dans la ligne reçue : le tableau n'est pas garanti modifié, affecter la colonne entière.
- Boucler sur des millions de lignes : le temps explose, vectoriser l'opération.

## À retenir

- Chaque tour donne un couple (index, Series).
- Vectoriser d'abord, boucler en dernier recours.
