---
mot: SVC
titre: "SVC (classifieur à vecteurs de support)"
niveau: 1
voir_aussi: [SVM, HINGE, RBF]
docs:
  - titre: "scikit-learn – SVC"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.svm.SVC.html
defis:
  - affirmation: "Un noyau permet à SVC de tracer une frontière courbe."
    reponse: vrai
    explication: "Le noyau RBF le fait par défaut."
    phrase: "Les noyaux permettent des frontières courbes."
  - affirmation: "SVC reste rapide quel que soit le nombre d'exemples."
    reponse: faux
    explication: "Son coût croît au moins au carré."
    phrase: "Le lancer sur des millions de lignes : le temps explose, mieux vaut un modèle linéaire plus léger."
---

## Définition

**SVC est la classe de classification à vecteurs de support de scikit-learn**. Elle cherche la frontière qui laisse la plus large marge entre les classes.

## Analogie

Tracer la route la plus large possible entre deux villages : seules les maisons du bord décident de son tracé.

## En pratique

```python
from sklearn.svm import SVC

X = [[0], [1], [3], [4]]
y = [0, 0, 1, 1]
modele = SVC(kernel="linear").fit(X, y)
print(modele.support_vectors_)  # les points qui fixent la frontière
```

## Pièges courants

- Lui donner des variables d'échelles très différentes : les distances sont faussées, il faut les mettre à l'échelle.
- Le lancer sur des millions de lignes : le temps explose, mieux vaut un modèle linéaire plus léger.

## À retenir

- Marge la plus large.
- Les noyaux permettent des frontières courbes.
