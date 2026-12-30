---
mot: STUMP
titre: "Stump (souche de décision)"
niveau: 1
voir_aussi: [STUMPS, ADABOOST]
docs:
  - titre: "Wikipedia – Decision stump"
    url: https://en.wikipedia.org/wiki/Decision_stump
defis:
  - affirmation: "Un stump combine plusieurs variables à la suite."
    reponse: faux
    explication: "Il n'en utilise qu'une."
    phrase: "Attendre qu'il capte des interactions entre variables : il n'en regarde qu'une."
  - affirmation: "Un stump ne pose qu'une seule question sur les données."
    reponse: vrai
    explication: "Sa profondeur est de 1."
    phrase: "Une seule coupure, deux feuilles."
---

## Définition

Un **stump** est un **arbre de décision à une seule question**. Trop simple pour briller seul, il est rapide, lisible et fait une bonne brique de départ.

## Analogie

Trier son courrier avec une seule question : « est-ce une facture ? »

## En pratique

```python
from sklearn.tree import DecisionTreeClassifier

X, y = [[1], [2], [8], [9]], [0, 0, 1, 1]
souche = DecisionTreeClassifier(max_depth=1).fit(X, y)
print(souche.get_n_leaves())  # une coupure, donc 2 feuilles
```

## Pièges courants

- Attendre qu'il capte des interactions entre variables : il n'en regarde qu'une.
- Le juger inutile : le comparer comme référence avant un modèle plus lourd.

## À retenir

- Une seule coupure, deux feuilles.
- Apprenant faible typique du boosting.
