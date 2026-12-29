---
mot: TUNING
titre: Tuning (réglage des hyperparamètres)
niveau: 2
voir_aussi: [SWEEP, OPTUNA, VALIDATION]
docs:
  - titre: scikit-learn – Tuning the hyper-parameters
    url: https://scikit-learn.org/stable/modules/grid_search.html
defis:
  - affirmation: "Régler les hyperparamètres sur le test fausse le score final."
    reponse: vrai
    explication: "Le test ne sert plus de juge neutre."
    phrase: "Régler sur le jeu de test : le score devient optimiste, utiliser une validation croisée à part."
  - affirmation: "Les hyperparamètres sont appris par le modèle pendant l'entraînement."
    reponse: faux
    explication: "Ils sont fixés avant."
    phrase: "Ces réglages sont fixés avant l'entraînement, contrairement aux paramètres que le modèle apprend."
---

## Définition

Le tuning consiste à **chercher les hyperparamètres qui généralisent le mieux**. Ces réglages sont fixés avant l'entraînement, contrairement aux paramètres que le modèle apprend.

## Analogie

Régler la hauteur de selle avant la course : ce n'est pas pédaler, mais cela change le chrono.

## En pratique

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import GridSearchCV
from sklearn.tree import DecisionTreeClassifier

X, y = load_iris(return_X_y=True)
recherche = GridSearchCV(
    DecisionTreeClassifier(random_state=0),
    {"max_depth": [2, 3, 5]},  # valeurs à essayer
    cv=5,
).fit(X, y)
print(recherche.best_params_)
```

## Pièges courants

- Régler sur le jeu de test : le score devient optimiste, utiliser une validation croisée à part.
- Tout régler d'un coup sur une grille énorme : une recherche aléatoire explore souvent mieux à budget égal.

## À retenir

- Hyperparamètre : choisi avant l'entraînement.
- Le test reste intact jusqu'au bout.
