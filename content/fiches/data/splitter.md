---
mot: SPLITTER
titre: "splitter"
niveau: 3
voir_aussi: [DEPTH, FOREST, GINI]
docs:
  - titre: "scikit-learn – DecisionTreeClassifier"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.tree.DecisionTreeClassifier.html
defis:
  - affirmation: "Par défaut, l'arbre cherche la meilleure coupure parmi les variables examinées."
    reponse: vrai
    explication: "`splitter` vaut `best`."
    phrase: "`best` est la valeur par défaut."
  - affirmation: "`splitter` découpe le jeu en entraînement et test."
    reponse: faux
    explication: "Il ne concerne que les nœuds de l'arbre."
    phrase: "Confondre avec le `cv` de la validation croisée : `splitter` agit sur les nœuds de l'arbre, pas sur les plis."
---

## Définition

Dans un arbre scikit-learn, `splitter` choisit **la façon de retenir une coupure à chaque nœud** : `best` cherche le meilleur seuil, `random` tire des seuils au hasard et garde le meilleur d'entre eux.

## Analogie

Chercher la meilleure place dans tout le parking, ou en essayer quelques-unes au hasard et prendre la meilleure.

## En pratique

```python
from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier

X, y = load_iris(return_X_y=True)
for mode in ("best", "random"):
    t = DecisionTreeClassifier(splitter=mode, random_state=0)
    t.fit(X, y)
    print(mode, t.get_n_leaves())   # arbres différents
```

## Pièges courants

- Confondre avec le `cv` de la validation croisée : `splitter` agit sur les nœuds de l'arbre, pas sur les plis.
- Attendre d'un arbre `random` seul un meilleur score : son intérêt apparaît surtout en ensemble.

## À retenir

- `best` est la valeur par défaut.
- `random` ajoute de l'aléa.
- Le critère (gini, entropie) reste un autre réglage.
