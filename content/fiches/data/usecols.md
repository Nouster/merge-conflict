---
mot: USECOLS
titre: "usecols"
niveau: 3
voir_aussi: [CSV, DTYPE, LOADER]
docs:
  - titre: "pandas – read_csv"
    url: https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html
defis:
  - affirmation: "usecols limite les colonnes chargées, ce qui économise de la mémoire."
    reponse: vrai
    explication: "Les colonnes écartées ne sont pas conservées."
    phrase: "Seules les colonnes listées sont chargées dans le DataFrame."
  - affirmation: "L'ordre donné à usecols fixe l'ordre des colonnes obtenues."
    reponse: faux
    explication: "L'ordre du fichier est conservé."
    phrase: "Compter sur l'ordre de la liste : usecols l'ignore, réordonnez avec df[cols] après lecture."
---

## Définition

Le paramètre **usecols** de read_csv **choisit les colonnes à lire**. Seules les colonnes listées sont chargées dans le DataFrame.

## Analogie

Au supermarché avec une liste : on ne remplit pas le chariot de tout le rayon.

## En pratique

```python
import io
import pandas as pd

f = io.StringIO("id,nom,prix\n1,a,9\n")
df = pd.read_csv(f, usecols=["prix", "id"])  # deux colonnes
print(df[["prix", "id"]])
```

## Pièges courants

- Compter sur l'ordre de la liste : usecols l'ignore, réordonnez avec df[cols] après lecture.
- Lire tout puis supprimer : la mémoire a déjà été payée, filtrez dès la lecture.

## À retenir

- Filtrer à la source.
- Une colonne absente lève une erreur.
