---
mot: FILLNA
titre: "fillna"
niveau: 3
voir_aussi: [ISNA, ASSIGN, IMPUTE]
docs:
  - titre: "pandas – DataFrame.fillna"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.fillna.html
defis:
  - affirmation: "La valeur de remplissage doit être la même à l'entraînement et en service."
    reponse: vrai
    explication: "Sinon le modèle reçoit des données différentes de celles qu'il a apprises."
    phrase: "La valeur de remplacement est un paramètre du modèle."
  - affirmation: "Par défaut, `fillna` modifie le DataFrame sur place."
    reponse: faux
    explication: "Elle renvoie un nouvel objet, à réaffecter."
    phrase: "`fillna` ne modifie pas l'objet d'origine par défaut."
---

## Définition

`fillna` **remplace les valeurs manquantes par une valeur choisie** et renvoie un nouvel objet. En production, cette valeur fait partie du modèle : elle s'apprend à l'entraînement puis se rejoue à l'identique.

## Analogie

Un formulaire incomplet qu'on remplit avec la réponse convenue d'avance, la même pour tous les dossiers.

## En pratique

```python
import pandas as pd

train = pd.DataFrame({"age": [30.0, None, 50.0]})
live = pd.DataFrame({"age": [float("nan")]})

defauts = {"age": train["age"].median()}  # appris sur le train
train = train.fillna(defauts)
live = live.fillna(defauts)               # même valeur en service
print(live["age"].iloc[0])                # 40.0
```

## Pièges courants

- Remplir avec la médiane du lot reçu en production : réutiliser la valeur calculée à l'entraînement.
- Appeler `df.fillna(0)` sans garder le résultat : la méthode renvoie une copie, qu'il faut réaffecter.

## À retenir

- La valeur de remplacement est un paramètre du modèle.
- `fillna` ne modifie pas l'objet d'origine par défaut.
- Un dictionnaire donne une valeur par colonne.
