---
mot: DESCRIBE
titre: "describe"
niveau: 3
voir_aussi: [QUARTILE, DATAFRAME, STD]
docs:
  - titre: "pandas – DataFrame.describe"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.describe.html
defis:
  - affirmation: "Sur un DataFrame mixte, describe() ne résume par défaut que les colonnes numériques."
    reponse: vrai
    explication: "Il faut include=\"all\" pour voir les autres."
    phrase: "Par défaut, seules les colonnes numériques d'un tableau mixte sont résumées."
  - affirmation: "La ligne count compte aussi les valeurs manquantes."
    reponse: faux
    explication: "Elle ne compte que les valeurs présentes."
    phrase: "Lire count comme le nombre de lignes : il exclut les valeurs manquantes."
---

## Définition

La méthode **describe** produit **un résumé statistique rapide** : effectif, moyenne, écart type, extrêmes et quartiles. Par défaut, seules les colonnes numériques d'un tableau mixte sont résumées.

## Analogie

La fiche de santé à l'accueil : quelques chiffres avant l'examen complet.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"age": [25, 31, None], "ville": ["a", "b", "a"]})
print(df.describe())               # numérique seulement
print(df.describe(include="all"))  # toutes les colonnes
```

## Pièges courants

- Lire count comme le nombre de lignes : il exclut les valeurs manquantes.
- Se fier à la moyenne seule : comparez-la à la médiane et aux extrêmes.

## À retenir

- Premier contrôle d'un jeu de données.
- count révèle les trous.
