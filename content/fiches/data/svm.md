---
mot: SVM
titre: "SVM (machine à vecteurs de support)"
niveau: 1
voir_aussi: [HYPERPLANE, RBF]
docs:
  - titre: "scikit-learn – Support Vector Machines"
    url: https://scikit-learn.org/stable/modules/svm.html
defis:
  - affirmation: "Tous les points d'entraînement pèsent sur la position de la frontière d'une SVM."
    reponse: faux
    explication: "Seuls les vecteurs de support comptent."
    phrase: "Seuls les vecteurs de support fixent la frontière."
  - affirmation: "Une SVM cherche à maximiser la marge entre les classes."
    reponse: vrai
    explication: "C'est son principe même."
    phrase: "Objectif : la marge la plus large."
---

## Définition

Une **SVM** cherche la frontière qui **sépare les classes avec la plus large marge**. Une marge confortable laisse de la place aux nouveaux exemples un peu différents.

## Analogie

Tracer la route la plus large possible entre deux villages : seules les maisons en bordure décident de son tracé.

## En pratique

```python
from sklearn.svm import SVC

X = [[0, 0], [1, 1], [3, 3], [4, 4]]
y = [0, 0, 1, 1]
modele = SVC(kernel="linear").fit(X, y)
print(modele.support_vectors_)  # les points qui fixent la frontière
```

## Pièges courants

- Oublier la mise à l'échelle : une variable aux grandes valeurs domine la marge, il faut standardiser.
- Lancer un noyau courbe sur des millions de lignes : préférer un modèle linéaire, bien plus rapide.

## À retenir

- Objectif : la marge la plus large.
- Seuls les vecteurs de support fixent la frontière.
- Un noyau permet des frontières courbes.
