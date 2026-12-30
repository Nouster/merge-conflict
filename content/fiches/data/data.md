---
mot: DATA
titre: "Data (données)"
niveau: 1
voir_aussi: [DATASET, PARAMETER]
docs:
  - titre: "pandas – 10 minutes to pandas"
    url: https://pandas.pydata.org/docs/user_guide/10min.html
defis:
  - affirmation: "Un modèle peut reproduire les biais présents dans ses données."
    reponse: vrai
    explication: "Il apprend ce qu'on lui montre, biais compris."
    phrase: "des exemples biaisés restent biaisés"
  - affirmation: "Ajouter des lignes corrige forcément un biais."
    reponse: faux
    explication: "Des lignes biaisées en plus ne corrigent rien."
    phrase: "Croire que plus de lignes suffit : des exemples biaisés restent biaisés"
---

## Définition

Les données sont les **exemples à partir desquels un modèle apprend**. Leur qualité et leur diversité bornent ce que le modèle pourra faire.

## Analogie

Les ingrédients d'une recette : un grand chef ne sauve pas des produits avariés.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"surface": [30, 55], "prix": [90, 160]})  # les données
print(df.describe())
```

## Pièges courants

- Croire que plus de lignes suffit : des exemples biaisés restent biaisés, il faut vérifier leur représentativité.
- Entraîner sans regarder les données : mieux vaut d'abord les explorer (valeurs manquantes, doublons).

## À retenir

- Le modèle n'apprend que ce que les données contiennent.
- On les explore avant de modéliser.
