---
mot: CLASSIFIER
titre: "Classifieur"
niveau: 1
voir_aussi: [PREDICTION, CONFUSION]
docs:
  - titre: "scikit-learn – Supervised learning"
    url: https://scikit-learn.org/stable/supervised_learning.html
defis:
  - affirmation: "Une exactitude de 99 % prouve toujours qu'un classifieur est bon."
    reponse: faux
    explication: "Pas si une classe représente 99 % des cas."
    phrase: "Se fier à la seule exactitude sur des classes déséquilibrées : regarder aussi le rappel et la précision."
  - affirmation: "Un classifieur prédit une catégorie parmi un ensemble connu."
    reponse: vrai
    explication: "C'est ce qui le distingue d'une régression."
    phrase: "Sortie : une catégorie."
---

## Définition

Un **classifieur** est un modèle qui **range chaque exemple dans une catégorie connue d'avance**. Il apprend à partir d'exemples déjà étiquetés, puis juge les nouveaux.

## Analogie

Le tri du courrier après avoir vu des milliers d'enveloppes rangées.

## En pratique

```python
from sklearn.neighbors import KNeighborsClassifier

X, y = [[1], [2], [8], [9]], ["petit", "petit", "grand", "grand"]
clf = KNeighborsClassifier(n_neighbors=1).fit(X, y)
print(clf.predict([[7]]))  # ['grand']
```

## Pièges courants

- Se fier à la seule exactitude sur des classes déséquilibrées : regarder aussi le rappel et la précision.
- L'employer pour prédire un montant : un nombre continu relève de la régression.

## À retenir

- Sortie : une catégorie.
- Il apprend d'exemples étiquetés.
