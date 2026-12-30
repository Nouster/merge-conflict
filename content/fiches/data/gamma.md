---
mot: GAMMA
titre: "Gamma (noyau RBF)"
niveau: 1
voir_aussi: [RBF, SVC, OVERFIT]
docs:
  - titre: "scikit-learn – RBF SVM parameters"
    url: https://scikit-learn.org/stable/auto_examples/svm/plot_rbf_parameters.html
defis:
  - affirmation: "Un gamma très grand favorise le surapprentissage."
    reponse: vrai
    explication: "La frontière colle aux exemples."
    phrase: "Trop grand : surapprentissage."
  - affirmation: "Un grand gamma donne une frontière très lisse."
    reponse: faux
    explication: "Elle devient sinueuse."
    phrase: "Grand, il donne une frontière très sinueuse"
---

## Définition

Gamma règle **la portée de l'influence de chaque exemple** dans un noyau RBF. Grand, il donne une frontière très sinueuse ; petit, une frontière lisse.

## Analogie

Une lampe torche étroite éclaire un point précis ; un lampadaire éclaire tout le quartier.

## En pratique

```python
from sklearn.svm import SVC

X, y = [[0], [1], [2], [3]], [0, 0, 1, 1]
clf = SVC(kernel="rbf", gamma=0.5).fit(X, y)  # portée
print(clf.predict([[2.5]]))
```

## Pièges courants

- Monter gamma pour gagner sur l'entraînement : valider sur des données à part.
- Régler gamma seul : il interagit avec `C`, chercher les deux ensemble.

## À retenir

- Grand gamma : influence locale.
- Trop grand : surapprentissage.
