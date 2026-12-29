---
mot: TESTSET
titre: "Test set (jeu de test)"
niveau: 1
voir_aussi: [TRAINSET, UNSEEN]
docs:
  - titre: "scikit-learn – Cross-validation"
    url: https://scikit-learn.org/stable/modules/cross_validation.html
defis:
  - affirmation: "Le jeu de test sert à l'évaluation finale."
    reponse: vrai
    explication: "Il est gardé à part jusqu'au bout."
    phrase: "**partie des données mise de côté pour l'évaluation finale**"
  - affirmation: "On peut régler le modèle d'après le score de test sans risque."
    reponse: faux
    explication: "Le score devient trop optimiste."
    phrase: "Régler le modèle d'après le score de test : utiliser un jeu de validation"
---

## Définition

Le jeu de test est une **partie des données mise de côté pour l'évaluation finale**. Jamais vu à l'entraînement, il estime le comportement sur du nouveau.

## Analogie

Le sujet d'examen gardé sous scellés : le voir avant fausse la note.

## En pratique

```python
from sklearn.model_selection import train_test_split

X, y = [[1], [2], [3], [4]], [0, 0, 1, 1]
# 25 % gardés pour la fin
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25)
```

## Pièges courants

- Régler le modèle d'après le score de test : utiliser un jeu de validation ou la validation croisée.
- Calculer la normalisation sur toutes les données : l'ajuster sur l'entraînement seul.

## À retenir

- On le touche à la fin, une fois.
- Sinon le score est trop optimiste.
