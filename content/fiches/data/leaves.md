---
mot: LEAVES
titre: "Feuilles d'un arbre"
niveau: 1
voir_aussi: [DEPTH, OVERFIT]
docs:
  - titre: "scikit-learn – Decision Trees"
    url: https://scikit-learn.org/stable/modules/tree.html
defis:
  - affirmation: "La prédiction d'un arbre se lit dans une feuille."
    reponse: vrai
    explication: "Les nœuds terminaux donnent la réponse."
    phrase: "**nœuds terminaux d'un arbre de décision**"
  - affirmation: "Une feuille pure contenant un seul exemple est très fiable."
    reponse: faux
    explication: "Un seul exemple ne prouve rien."
    phrase: "avec un seul exemple, elle ne prouve rien"
---

## Définition

Les feuilles sont les **nœuds terminaux d'un arbre de décision**, ceux qui donnent la prédiction. Plus il y en a, plus l'arbre découpe finement les données.

## Analogie

Les destinations d'un livre dont vous êtes le héros : après les choix, la fin.

## En pratique

```python
from sklearn.tree import DecisionTreeClassifier

X, y = [[1], [2], [3], [4]], [0, 0, 1, 1]
tree = DecisionTreeClassifier(max_leaf_nodes=2).fit(X, y)
print(tree.get_n_leaves())  # nombre de feuilles
```

## Pièges courants

- Laisser l'arbre créer une feuille par exemple : limiter avec `max_leaf_nodes` ou `min_samples_leaf`.
- Croire qu'une feuille pure est fiable : avec un seul exemple, elle ne prouve rien.

## À retenir

- La feuille porte la prédiction.
- Trop de feuilles mène au surapprentissage.
