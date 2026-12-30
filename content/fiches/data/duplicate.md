---
mot: DUPLICATE
titre: "Doublon"
niveau: 2
voir_aussi: [ATTRIBUTE, KFOLD]
docs:
  - titre: "pandas – DataFrame.duplicated"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.duplicated.html
defis:
  - affirmation: "Un doublon réparti entre train et test peut gonfler le score."
    reponse: vrai
    explication: "Le modèle a déjà vu la réponse."
    phrase: "S'il se retrouve de part et d'autre du découpage train/test, le score mesure en partie la mémoire du modèle."
  - affirmation: "Deux lignes identiques sont forcément une erreur de saisie."
    reponse: faux
    explication: "Elles peuvent décrire deux événements réels."
    phrase: "Deux lignes égales ne sont pas toujours une erreur."
---

## Définition

Un doublon est **une ligne qui répète une observation déjà présente**, à l'identique ou presque. S'il se retrouve de part et d'autre du découpage train/test, le score mesure en partie la mémoire du modèle.

## Analogie

Une question d'examen déjà donnée en exercice : la bonne note ne prouve pas qu'on a compris.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"id": [1, 2, 2], "montant": [10, 20, 20]})
print(df.duplicated().sum())  # répétitions après la première
df = df.drop_duplicates()
print(len(df))
```

## Pièges courants

- Supprimer les doublons après le découpage : le faire avant, pour qu'aucune copie ne traverse.
- Effacer toute ligne identique sans réfléchir : deux achats égaux peuvent être réels, vérifier un identifiant.

## À retenir

- Repérer avant de découper.
- Deux lignes égales ne sont pas toujours une erreur.
