---
mot: NODE
titre: "Nœud d'un arbre"
niveau: 1
voir_aussi: [LEAF, DEPTH, CART]
docs:
  - titre: "scikit-learn – Decision Trees"
    url: https://scikit-learn.org/stable/modules/tree.html
defis:
  - affirmation: "Le premier nœud d'un arbre s'appelle la racine."
    reponse: vrai
    explication: "Tous les chemins partent d'elle."
    phrase: "La racine est le premier nœud."
  - affirmation: "Plus un arbre a de nœuds, meilleur il est sur de nouvelles données."
    reponse: faux
    explication: "Il risque le surapprentissage."
    phrase: "Croire que plus de nœuds donne un meilleur modèle : un arbre énorme finit par réciter ses données."
---

## Définition

Un nœud est **un point d'un arbre de décision**. Un nœud interne pose une question sur une variable, un nœud terminal donne la réponse.

## Analogie

Une case d'un jeu « Qui est-ce ? » : selon la réponse oui ou non, on file vers la question suivante.

## En pratique

```python
from sklearn.tree import DecisionTreeClassifier

tree = DecisionTreeClassifier()
tree.fit([[1], [2], [8], [9]], [0, 0, 1, 1])
print(tree.tree_.node_count)  # la racine et ses deux enfants
```

## Pièges courants

- Croire qu'un nœud teste toutes les variables : dans CART, il n'en teste qu'une à la fois.
- Croire que plus de nœuds donne un meilleur modèle : un arbre énorme finit par réciter ses données.

## À retenir

- La racine est le premier nœud.
- Un nœud interne = une question.
