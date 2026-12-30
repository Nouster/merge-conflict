---
mot: INSTANCE
titre: "Instance (exemple)"
niveau: 1
voir_aussi: [DATASET, KNN]
docs:
  - titre: "Wikipedia – Instance-based learning"
    url: https://en.wikipedia.org/wiki/Instance-based_learning
defis:
  - affirmation: "Une instance désigne une colonne du tableau."
    reponse: faux
    explication: "Une colonne est une caractéristique."
    phrase: "Confondre avec une caractéristique : la ligne est l'exemple, la colonne la caractéristique."
  - affirmation: "Dans un tableau de données, une instance est en général une ligne."
    reponse: vrai
    explication: "Chaque ligne décrit un exemple."
    phrase: "Une instance = un exemple."
---

## Définition

En machine learning, une **instance** est **un exemple isolé**, souvent une ligne du tableau. C'est l'unité qu'un modèle apprend à classer ou à chiffrer.

## Analogie

Un dossier de patient dans une pile : mêmes rubriques, valeurs différentes.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"age": [20, 35], "ville": ["Lyon", "Metz"]})
print(df.iloc[0])  # une instance = une ligne
print(len(df))     # 2 instances
```

## Pièges courants

- Confondre avec une caractéristique : la ligne est l'exemple, la colonne la caractéristique.
- Laisser la même ligne dans l'entraînement et le test : dédoublonner avant de découper.

## À retenir

- Une instance = un exemple.
- Ses colonnes sont les caractéristiques.
