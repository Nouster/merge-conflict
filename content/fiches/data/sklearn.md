---
mot: SKLEARN
titre: "sklearn (scikit-learn)"
niveau: 2
voir_aussi: [REGRESSOR, VALIDATION, SFS]
docs:
  - titre: "scikit-learn – Getting Started"
    url: https://scikit-learn.org/stable/getting_started.html
defis:
  - affirmation: "Changer de modèle sklearn demande souvent peu de code."
    reponse: vrai
    explication: "L'interface est commune."
    phrase: "Tous ses modèles partagent la même interface (`fit`, puis `predict` ou `transform`), ce qui permet de les échanger sans réécrire le code."
  - affirmation: "Le paquet à installer avec pip s'appelle sklearn."
    reponse: faux
    explication: "Il s'appelle scikit-learn."
    phrase: "Taper `pip install sklearn` : le paquet à installer s'appelle `scikit-learn`, seul l'import dit `sklearn`."
---

## Définition

`sklearn` est le **nom d'import de scikit-learn**, la bibliothèque de machine learning classique en Python. Tous ses modèles partagent la même interface (`fit`, puis `predict` ou `transform`), ce qui permet de les échanger sans réécrire le code.

## Analogie

Des prises électriques normalisées : on change d'appareil sans refaire l'installation.

## En pratique

```python
from sklearn.linear_model import LinearRegression

X = [[1], [2], [3]]
y = [2, 4, 6]
modele = LinearRegression().fit(X, y)   # même geste pour tous
print(modele.predict([[4]]))
```

## Pièges courants

- Taper `pip install sklearn` : le paquet à installer s'appelle `scikit-learn`, seul l'import dit `sklearn`.
- Appeler `fit` sur les données de test : on apprend sur l'entraînement, puis on applique au test.

## À retenir

- On installe scikit-learn, on importe sklearn.
- fit apprend, predict ou transform applique.
