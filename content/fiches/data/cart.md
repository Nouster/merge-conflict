---
mot: CART
titre: "CART, arbres de décision"
niveau: 1
voir_aussi: [NODE, GINI, LEAF]
docs:
  - titre: "scikit-learn – Decision Trees"
    url: https://scikit-learn.org/stable/modules/tree.html
defis:
  - affirmation: "CART sert aussi bien à classer qu'à prédire une valeur."
    reponse: vrai
    explication: "Son nom le dit : classification et régression."
    phrase: "Classification et régression."
  - affirmation: "Il faut absolument normaliser les variables avant de construire un arbre."
    reponse: faux
    explication: "Seul l'ordre des valeurs compte."
    phrase: "Croire qu'il faut mettre les variables à l'échelle : un arbre compare des valeurs à un seuil."
---

## Définition

CART désigne **un algorithme qui construit un arbre par coupes successives en deux**. Il sert à la classification comme à la régression.

## Analogie

Trier un tas de linge en deux, puis encore en deux, jusqu'à obtenir des piles homogènes.

## En pratique

```python
from sklearn.tree import DecisionTreeClassifier, export_text

tree = DecisionTreeClassifier(criterion="gini")  # version optimisée de CART
tree.fit([[1], [2], [8], [9]], [0, 0, 1, 1])
print(export_text(tree))
```

## Pièges courants

- Croire qu'il faut mettre les variables à l'échelle : un arbre compare des valeurs à un seuil.
- Croire l'arbre stable : de petits changements de données peuvent le transformer.

## À retenir

- Coupes binaires, une variable à la fois.
- Classification et régression.
