---
mot: SPLITS
titre: "Splits d'un arbre"
niveau: 1
voir_aussi: [DEPTH, GINI]
docs:
  - titre: "scikit-learn – Decision Trees"
    url: https://scikit-learn.org/stable/modules/tree.html
defis:
  - affirmation: "Un arbre teste toutes les suites de coupures possibles avant de choisir la meilleure."
    reponse: faux
    explication: "Il est glouton."
    phrase: "Croire la suite de coupures optimale : l'arbre choisit la meilleure à chaque étape seulement."
  - affirmation: "Un arbre choisit ses coupures pour rendre les groupes plus homogènes."
    reponse: vrai
    explication: "C'est le critère de choix."
    phrase: "But : des groupes plus purs."
---

## Définition

Les **splits** sont les **questions qui coupent les données** dans un arbre de décision. Chacune est choisie pour obtenir des groupes plus homogènes qu'avant.

## Analogie

Le jeu « Qui est-ce ? » : chaque question élimine le plus de candidats possible.

## En pratique

```python
from sklearn.tree import DecisionTreeClassifier, export_text

X, y = [[1], [2], [8], [9]], [0, 0, 1, 1]
arbre = DecisionTreeClassifier().fit(X, y)
print(export_text(arbre))  # affiche la coupure choisie
```

## Pièges courants

- Laisser l'arbre couper jusqu'au dernier exemple : limiter la profondeur.
- Croire la suite de coupures optimale : l'arbre choisit la meilleure à chaque étape seulement.

## À retenir

- Une coupure = une question sur une variable.
- But : des groupes plus purs.
