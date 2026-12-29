---
mot: PARQUET
titre: "Parquet"
niveau: 3
voir_aussi: [CSV, USECOLS]
docs:
  - titre: "Apache Parquet – Documentation"
    url: https://parquet.apache.org/docs/
  - titre: "pandas – to_parquet"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_parquet.html
defis:
  - affirmation: "Parquet permet de ne lire que les colonnes utiles."
    reponse: vrai
    explication: "Le stockage est en colonnes."
    phrase: "Parquet est **un format binaire en colonnes, typé et compressé** : on lit seulement les colonnes utiles."
  - affirmation: "Parquet est le format idéal pour ajouter des lignes une par une."
    reponse: faux
    explication: "Il est pensé pour des écritures en bloc."
    phrase: "Écrire une ligne à la fois : on obtient une multitude de petits fichiers, regroupez les écritures en gros lots."
---

## Définition

Parquet est **un format binaire en colonnes, typé et compressé** : on lit seulement les colonnes utiles. Il est courant pour les jeux de données et les caches d'embeddings volumineux.

## Analogie

Une bibliothèque rangée par rubrique plutôt que par visiteur : on va droit au rayon voulu.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"id": [1, 2], "lang": ["fr", "en"]})
df.to_parquet("chunks.parquet")  # nécessite pyarrow

# seules les colonnes demandées sont lues
print(pd.read_parquet("chunks.parquet", columns=["lang"]))
```

## Pièges courants

- Écrire une ligne à la fois : on obtient une multitude de petits fichiers, regroupez les écritures en gros lots.
- Partitionner sur un identifiant unique : un dossier par ligne apparaît, choisissez une colonne à peu de valeurs.

## À retenir

- Colonnes, types, compression.
- Lecture sélective.
