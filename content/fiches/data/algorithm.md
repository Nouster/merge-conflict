---
mot: ALGORITHM
titre: "Algorithme"
niveau: 1
voir_aussi: [TASK, METRIC, KNN]
docs:
  - titre: "Wikipedia – Algorithm"
    url: https://en.wikipedia.org/wiki/Algorithm
defis:
  - affirmation: "Un algorithme et un modèle sont la même chose."
    reponse: faux
    explication: "L'un est la méthode, l'autre son résultat."
    phrase: "Confondre algorithme et modèle : l'algorithme apprend, le modèle est le résultat de cet apprentissage."
  - affirmation: "Entraîner un algorithme sur des données produit un modèle."
    reponse: vrai
    explication: "C'est le rôle de `fit`."
    phrase: "Algorithme + données = modèle."
---

## Définition

Un **algorithme** est une **suite d'étapes précises qui résout un problème**. En machine learning, il lit des exemples et en tire un modèle capable de prédire.

## Analogie

Une recette de cuisine : suivie pas à pas, elle transforme les ingrédients en plat. Elle ne garantit rien si les ingrédients sont mauvais.

## En pratique

```python
from sklearn.tree import DecisionTreeClassifier

X, y = [[0], [1], [8], [9]], [0, 0, 1, 1]
algo = DecisionTreeClassifier()    # l'algorithme, pas encore entraîné
modele = algo.fit(X, y)            # entraîné : c'est le modèle
print(modele.predict([[7]]))       # [1]
```

## Pièges courants

- Confondre algorithme et modèle : l'algorithme apprend, le modèle est le résultat de cet apprentissage.
- Chercher le meilleur algorithme en général : il faut en comparer plusieurs sur ses propres données.

## À retenir

- Algorithme + données = modèle.
- Aucun algorithme ne gagne partout.
