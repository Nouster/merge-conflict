---
mot: TUNE
titre: "Régler (tune)"
niveau: 1
voir_aussi: [OVERFIT, BASELINE, ELASTIC]
docs:
  - titre: "scikit-learn – Recherche d'hyperparamètres"
    url: https://scikit-learn.org/stable/modules/grid_search.html
defis:
  - affirmation: "Le jeu de test sert à choisir les hyperparamètres."
    reponse: faux
    explication: "Cela fausse le score final."
    phrase: "Régler les hyperparamètres sur le jeu de test : utiliser la validation croisée, le test reste intact."
  - affirmation: "Un hyperparamètre est fixé avant l'apprentissage."
    reponse: vrai
    explication: "Le modèle ne l'apprend pas."
    phrase: "Hyperparamètre : choisi par toi, pas appris."
---

## Définition

**Tune** un modèle, c'est **chercher les meilleurs hyperparamètres**, les réglages fixés avant l'apprentissage. On compare les essais sur des données de validation, jamais sur le test.

## Analogie

Régler une radio : on tourne le bouton jusqu'au son le plus net.

## En pratique

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import GridSearchCV
from sklearn.tree import DecisionTreeClassifier

X, y = load_iris(return_X_y=True)
grille = {"max_depth": [1, 2, 3, 4]}                        # valeurs à essayer
essai = GridSearchCV(DecisionTreeClassifier(), grille, cv=5).fit(X, y)
print(essai.best_params_)
```

## Pièges courants

- Régler les hyperparamètres sur le jeu de test : utiliser la validation croisée, le test reste intact.
- Tout régler d'un coup sur une grille géante : commencer par les réglages les plus influents.

## À retenir

- Hyperparamètre : choisi par toi, pas appris.
- Le test ne sert qu'à la fin.
