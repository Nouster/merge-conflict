---
mot: PROFILING
titre: "Profilage des données"
niveau: 2
voir_aussi: [WRANGLING, MIN, STD]
docs:
  - titre: "pandas – DataFrame.describe"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.describe.html
defis:
  - affirmation: "Le profilage précède la transformation des données."
    reponse: vrai
    explication: "On constate avant de modifier."
    phrase: "Le **data profiling** dresse **le portrait d'un jeu de données avant toute transformation** : types, valeurs manquantes, extrêmes, cardinalités."
  - affirmation: "`describe()` résume toujours toutes les colonnes."
    reponse: faux
    explication: "Il faut `include=\"all\"` pour un tableau mixte."
    phrase: "Se fier à `describe()` seul : par défaut, il ignore les colonnes texte d'un tableau mixte ; ajouter `include=\"all\"`."
---

## Définition

Le **data profiling** dresse **le portrait d'un jeu de données avant toute transformation** : types, valeurs manquantes, extrêmes, cardinalités. Il constate, là où le nettoyage modifie.

## Analogie

La visite d'un appartement avant travaux : on note les fissures, on ne repeint pas encore.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"age": [31, None, 250], "ville": ["Lyon", "lyon", "Lyon"]})
print(df.dtypes)
print(df.isna().sum())               # trous par colonne
print(df.describe(include="all"))    # résumé de chaque colonne
```

## Pièges courants

- S'en tenir aux cinq premières lignes : les anomalies se cachent ailleurs ; résumer toutes les colonnes.
- Se fier à `describe()` seul : par défaut, il ignore les colonnes texte d'un tableau mixte ; ajouter `include="all"`.

## À retenir

- Observer avant de corriger.
- Manquants, extrêmes, cardinalités.
