---
mot: LEAF
titre: "Feuille d'un arbre"
niveau: 1
voir_aussi: [NODE, DEPTH, LEAVES]
docs:
  - titre: "scikit-learn – Decision Trees"
    url: https://scikit-learn.org/stable/modules/tree.html
defis:
  - affirmation: "Le réglage `min_samples_leaf` impose un effectif minimal aux feuilles."
    reponse: vrai
    explication: "Il empêche des feuilles trop spécifiques."
    phrase: "`min_samples_leaf` évite les feuilles trop petites."
  - affirmation: "Un arbre de régression classique calcule une droite dans chaque feuille."
    reponse: faux
    explication: "Il rend une valeur constante."
    phrase: "Croire qu'un arbre de régression rend une droite dans chaque feuille : il rend une constante, souvent la moyenne."
---

## Définition

Une feuille est **un nœud terminal d'un arbre de décision**. Elle ne pose plus de question : elle rend une classe ou une valeur, déduite des cas d'entraînement qui y sont tombés.

## Analogie

Le dernier guichet d'une administration : plus de renvoi, on vous donne enfin la réponse.

## En pratique

```python
from sklearn.tree import DecisionTreeRegressor

tree = DecisionTreeRegressor(min_samples_leaf=2)  # 2 cas au moins par feuille
tree.fit([[1], [2], [8], [9]], [10, 12, 30, 32])
print(tree.get_n_leaves())
```

## Pièges courants

- Autoriser des feuilles d'un seul cas sans contrôle : augmenter `min_samples_leaf` limite le surapprentissage.
- Croire qu'un arbre de régression rend une droite dans chaque feuille : il rend une constante, souvent la moyenne.

## À retenir

- Feuille = réponse finale.
- `min_samples_leaf` évite les feuilles trop petites.
