---
mot: SCALER
titre: "Scaler"
niveau: 2
voir_aussi: [STD, MIN, WARD]
docs:
  - titre: "scikit-learn – Preprocessing data"
    url: https://scikit-learn.org/stable/modules/preprocessing.html
defis:
  - affirmation: "Un scaler s'ajuste sur les données d'entraînement seulement."
    reponse: vrai
    explication: "Le test est seulement transformé."
    phrase: "Appeler `fit` sur le test : l'échelle change et l'information fuit ; n'appeler que `transform`."
  - affirmation: "Standardiser rend une variable gaussienne."
    reponse: faux
    explication: "La forme ne change pas."
    phrase: "Croire que la standardisation rend les données gaussiennes : la forme de la distribution reste la même."
---

## Définition

Un **scaler** **ramène les variables numériques à des échelles comparables**. Il change l'unité, pas l'ordre des valeurs ni leur sens.

## Analogie

Convertir toutes les monnaies avant de comparer des prix.

## En pratique

```python
from sklearn.preprocessing import StandardScaler

train = [[1.0], [2.0], [3.0]]
test = [[10.0]]
sc = StandardScaler().fit(train)   # appris sur l'entraînement seul
print(sc.transform(test))
```

## Pièges courants

- Appeler `fit` sur le test : l'échelle change et l'information fuit ; n'appeler que `transform`.
- Croire que la standardisation rend les données gaussiennes : la forme de la distribution reste la même.

## À retenir

- Utile aux distances et gradients.
- Les arbres en ont peu besoin.
