---
mot: RFECV
titre: "RFECV"
niveau: 3
voir_aussi: [SCORER, STEPS, ESTIMATOR]
docs:
  - titre: "scikit-learn – RFECV"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.feature_selection.RFECV.html
defis:
  - affirmation: "RFECV élimine des variables et choisit leur nombre par validation croisée."
    reponse: vrai
    explication: "Il n'est pas fixé à l'avance."
    phrase: "RFECV est **une élimination récursive des variables les moins utiles, où la validation croisée choisit combien en garder**."
  - affirmation: "On peut sélectionner sur tout le jeu puis évaluer sans biais."
    reponse: faux
    explication: "Le score serait trop optimiste."
    phrase: "Sélectionner sur tout le jeu puis évaluer : placer la sélection dans le Pipeline."
---

## Définition

RFECV est **une élimination récursive des variables les moins utiles, où la validation croisée choisit combien en garder**. Il s'appuie sur les coefficients ou importances du modèle.

## Analogie

Alléger un sac de randonnée objet par objet, en testant la marche à chaque fois.

## En pratique

```python
from sklearn.datasets import make_classification
from sklearn.feature_selection import RFECV
from sklearn.svm import SVC

X, y = make_classification(n_features=10, n_informative=3,
                           random_state=0)
sel = RFECV(SVC(kernel="linear"), step=1, cv=5).fit(X, y)

print(sel.n_features_)  # nombre retenu
print(sel.support_)     # variables gardées
```

## Pièges courants

- Sélectionner sur tout le jeu puis évaluer : placer la sélection dans le Pipeline.
- Utiliser un SVC à noyau RBF tel quel : il n'a pas de `coef_`, prendre un noyau linéaire.

## À retenir

- RFE plus validation croisée.
- Coûteux : de nombreux entraînements.
