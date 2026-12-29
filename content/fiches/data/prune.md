---
mot: PRUNE
titre: Élagage (prune)
niveau: 2
voir_aussi: [DEPTH, LEAVES, OVERFIT]
docs:
  - titre: scikit-learn – Post pruning with cost complexity
    url: https://scikit-learn.org/stable/auto_examples/tree/plot_cost_complexity_pruning.html
defis:
  - affirmation: "Un élagage trop fort peut vider l'arbre de sa substance."
    reponse: vrai
    explication: "Il faut doser `ccp_alpha`."
    phrase: "Choisir `ccp_alpha` au hasard : trop grand, il ne reste presque rien, le régler par validation croisée."
  - affirmation: "L'élagage se fait avant de faire croître l'arbre."
    reponse: faux
    explication: "Il intervient après la croissance."
    phrase: "Cela se fait après la croissance, alors qu'une limite comme `max_depth` l'arrête en route."
---

## Définition

Élaguer, c'est **supprimer des branches d'un arbre qui apportent trop peu pour leur complexité**. Cela se fait après la croissance, alors qu'une limite comme `max_depth` l'arrête en route.

## Analogie

Le jardinier taille les rameaux chétifs pour que l'arbre garde une forme solide.

## En pratique

```python
from sklearn.datasets import load_breast_cancer
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
libre = DecisionTreeClassifier(random_state=0).fit(X, y)
taille = DecisionTreeClassifier(ccp_alpha=0.01, random_state=0).fit(X, y)  # élague
print(libre.get_n_leaves(), taille.get_n_leaves())
```

## Pièges courants

- Choisir `ccp_alpha` au hasard : trop grand, il ne reste presque rien, le régler par validation croisée.
- Juger l'élagage sur le train : le score y baisse, comparer sur des données non vues.

## À retenir

- Moins de feuilles, moins de surapprentissage.
- `ccp_alpha` règle la sévérité.
