---
mot: TASK
titre: "Tâche (task)"
niveau: 1
voir_aussi: [ALGORITHM, METRIC, GOAL]
docs:
  - titre: "Google – Framing an ML problem"
    url: https://developers.google.com/machine-learning/problem-framing/ml-framing
defis:
  - affirmation: "On choisit l'algorithme avant de définir la tâche."
    reponse: faux
    explication: "La tâche guide le choix."
    phrase: "Choisir l'algorithme avant la tâche : il faut d'abord dire ce qu'on veut prédire."
  - affirmation: "Prédire une étiquette est une tâche de classification."
    reponse: vrai
    explication: "La sortie est une catégorie."
    phrase: "Un nombre : régression. Une étiquette : classification."
---

## Définition

Une **task** (tâche) est **le type de problème confié au modèle** : classer, prédire un nombre, regrouper. Elle décide quels algorithmes et quelles notes ont un sens.

## Analogie

Au restaurant, couper, cuire et dresser sont des travaux différents : on ne choisit pas le même outil.

## En pratique

```python
from sklearn.linear_model import LinearRegression, LogisticRegression

X = [[1], [2], [3], [4]]
reg = LinearRegression().fit(X, [10.0, 20.0, 30.0, 40.0])   # tâche : prédire un nombre
clf = LogisticRegression().fit(X, ["non", "non", "oui", "oui"])  # tâche : classer
print(reg.predict([[5]]), clf.predict([[5]]))
```

## Pièges courants

- Choisir l'algorithme avant la tâche : il faut d'abord dire ce qu'on veut prédire.
- Traiter des numéros de catégorie comme des quantités : un code postal se classe, il ne se calcule pas.

## À retenir

- Nommer la tâche en premier.
- Un nombre : régression. Une étiquette : classification.
