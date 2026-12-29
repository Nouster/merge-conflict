---
mot: STOPPING
titre: "Early stopping"
niveau: 2
voir_aussi: [TRAINING, PARSIMONY]
docs:
  - titre: "scikit-learn – Early stopping in Gradient Boosting"
    url: https://scikit-learn.org/stable/auto_examples/ensemble/plot_gradient_boosting_early_stopping.html
defis:
  - affirmation: "L'early stopping se décide sur des données de validation."
    reponse: vrai
    explication: "L'arrêt est déclenché par le score de validation."
    phrase: "L'**early stopping** interrompt l'apprentissage **quand le score sur des données de validation ne s'améliore plus**."
  - affirmation: "Le score d'entraînement suffit à décider quand arrêter."
    reponse: faux
    explication: "Il continue souvent de monter alors que le modèle surapprend."
    phrase: "Surveiller le score d'entraînement : il s'améliore presque toujours ; il faut suivre un score de validation."
---

## Définition

L'**early stopping** interrompt l'apprentissage **quand le score sur des données de validation ne s'améliore plus**. Il agit pendant l'apprentissage, contrairement à l'élagage qui retire après coup.

## Analogie

Sortir un gâteau dès que la lame ressort sèche, au lieu de suivre aveuglément la durée de la recette.

## En pratique

```python
from sklearn.datasets import make_classification
from sklearn.ensemble import GradientBoostingClassifier

X, y = make_classification(n_samples=500, random_state=0)
model = GradientBoostingClassifier(
    n_estimators=500,
    validation_fraction=0.2,
    n_iter_no_change=5,  # patience : 5 tours sans progrès, on s'arrête
    random_state=0,
).fit(X, y)
print(model.n_estimators_)  # arbres réellement construits
```

## Pièges courants

- Surveiller le score d'entraînement : il s'améliore presque toujours ; il faut suivre un score de validation.
- Choisir une patience de un tour : le score fluctue, il faut lui laisser quelques itérations.

## À retenir

- Arrêt piloté par la validation.
- La patience tolère les fluctuations.
- Le jeu de test reste à part.
