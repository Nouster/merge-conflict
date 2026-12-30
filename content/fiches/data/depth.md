---
mot: DEPTH
titre: "Profondeur d'un arbre"
niveau: 1
voir_aussi: [NODE, LEAF, OVERFIT]
docs:
  - titre: "scikit-learn – Decision Trees"
    url: https://scikit-learn.org/stable/modules/tree.html
defis:
  - affirmation: "Le paramètre `max_depth` limite la profondeur d'un arbre."
    reponse: vrai
    explication: "C'est un frein simple au surapprentissage."
    phrase: "`max_depth` limite la profondeur."
  - affirmation: "On choisit la profondeur d'un arbre en regardant le score sur le jeu de test."
    reponse: faux
    explication: "Il ne servirait plus d'arbitre neutre."
    phrase: "Choisir `max_depth` sur le jeu de test : on le choisit par validation croisée."
---

## Définition

La profondeur est **le nombre d'étages entre la racine et la feuille la plus basse**. Elle règle la finesse des questions qu'un arbre peut enchaîner.

## Analogie

Le jeu des vingt questions : plus on en autorise, plus on peut cerner un cas précis.

## En pratique

```python
from sklearn.tree import DecisionTreeClassifier

tree = DecisionTreeClassifier(max_depth=2)  # deux questions à la suite au plus
tree.fit([[1], [2], [3], [4]], [0, 1, 0, 1])
print(tree.get_depth())
```

## Pièges courants

- Laisser la profondeur illimitée sans vérifier : comparer les scores d'entraînement et de validation.
- Choisir `max_depth` sur le jeu de test : on le choisit par validation croisée.

## À retenir

- Plus profond = plus précis sur l'entraînement, pas forcément ailleurs.
- `max_depth` limite la profondeur.
