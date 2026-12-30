---
mot: OVERFIT
titre: "Overfit (surapprentissage)"
niveau: 1
voir_aussi: [UNDERFIT, VARIANCE, SHRINKAGE]
docs:
  - titre: "scikit-learn – Courbes d'apprentissage"
    url: https://scikit-learn.org/stable/modules/learning_curve.html
defis:
  - affirmation: "Un excellent score d'entraînement suffit à juger un modèle."
    reponse: faux
    explication: "Seules des données nouvelles le disent."
    phrase: "Juger un modèle sur ses données d'entraînement : il faut un jeu de test jamais vu."
  - affirmation: "Un grand écart entre score d'entraînement et score de test signale un surapprentissage."
    reponse: vrai
    explication: "Le modèle ne généralise pas."
    phrase: "Grand écart entraînement / test = alerte."
---

## Définition

Un modèle **overfit** quand il **apprend le bruit des exemples d'entraînement** au lieu de la tendance. Il brille sur ce qu'il a vu et échoue sur le reste.

## Analogie

L'élève qui apprend les corrigés par cœur : parfait sur les annales, perdu à l'examen.

## En pratique

```python
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = make_classification(flip_y=0.2, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)
arbre = DecisionTreeClassifier().fit(X_tr, y_tr)                # aucune limite
print(arbre.score(X_tr, y_tr), arbre.score(X_te, y_te))         # grand écart
```

## Pièges courants

- Juger un modèle sur ses données d'entraînement : il faut un jeu de test jamais vu.
- Croire qu'un modèle plus complexe est toujours meilleur : limiter sa complexité aide souvent.

## À retenir

- Grand écart entraînement / test = alerte.
- Remèdes : plus de données, modèle plus simple, régularisation.
