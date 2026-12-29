---
mot: EDA
titre: "Analyse exploratoire (EDA)"
niveau: 2
voir_aussi: [HIST, DUPLICATE, ATTRIBUTE]
docs:
  - titre: "NIST – Exploratory Data Analysis"
    url: https://www.itl.nist.gov/div898/handbook/eda/eda.htm
defis:
  - affirmation: "L'EDA précède la modélisation."
    reponse: vrai
    explication: "Elle guide les choix suivants."
    phrase: "**examiner les données par des résumés et des graphiques avant de modéliser**"
  - affirmation: "Un lien repéré pendant l'EDA est une preuve établie."
    reponse: faux
    explication: "Il reste à le confirmer."
    phrase: "Elle produit des questions et des hypothèses, pas une preuve."
---

## Définition

L'EDA (exploratory data analysis) consiste à **examiner les données par des résumés et des graphiques avant de modéliser** : distributions, valeurs manquantes, liens, anomalies. Elle produit des questions et des hypothèses, pas une preuve.

## Analogie

Faire le tour d'un appartement avant d'acheter des meubles : on mesure, on ouvre les placards.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"age": [22, 35, None, 120], "ville": ["Lyon", "Lille", "Lyon", "Lyon"]})
print(df.describe())       # étendue : un âge suspect saute aux yeux
print(df.isna().sum())     # trous par colonne
print(df["ville"].value_counts())
```

## Pièges courants

- Se précipiter sur le modèle : regarder d'abord les types, les trous et les extrêmes.
- Explorer le jeu de test avec le reste : le mettre de côté avant d'en tirer des choix.

## À retenir

- Regarder avant de modéliser.
- Une piste trouvée reste à confirmer.
