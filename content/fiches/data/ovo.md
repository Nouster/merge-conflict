---
mot: OVO
titre: "OVO, un contre un"
niveau: 1
voir_aussi: [SVM, CLASSIFIER, SVC]
docs:
  - titre: "scikit-learn – Multiclass and multioutput algorithms"
    url: https://scikit-learn.org/stable/modules/multiclass.html
defis:
  - affirmation: "Avec k classes, cette stratégie entraîne k(k-1)/2 modèles."
    reponse: vrai
    explication: "C'est le nombre de paires."
    phrase: "Un modèle par paire : k(k-1)/2."
  - affirmation: "Un contre un entraîne exactement un modèle par classe."
    reponse: faux
    explication: "C'est le principe du un contre tous."
    phrase: "Confondre avec un contre tous : celui-ci entraîne un seul modèle par classe."
---

## Définition

La stratégie OVO **entraîne un classifieur binaire pour chaque paire de classes**. La classe qui remporte le plus de duels est choisie.

## Analogie

Un tournoi où chaque équipe affronte toutes les autres, puis on compte les victoires.

## En pratique

```python
from sklearn.multiclass import OneVsOneClassifier
from sklearn.svm import LinearSVC

X, y = [[0], [1], [5], [6], [10], [11]], [0, 0, 1, 1, 2, 2]
model = OneVsOneClassifier(LinearSVC()).fit(X, y)
print(len(model.estimators_))  # 3 paires pour 3 classes
```

## Pièges courants

- Confondre avec un contre tous : celui-ci entraîne un seul modèle par classe.
- Oublier que le nombre de modèles croît vite : avec beaucoup de classes, le coût grimpe.

## À retenir

- Un modèle par paire : k(k-1)/2.
- La décision se prend au vote.
