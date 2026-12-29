---
mot: VALIDATION
titre: "Validation"
niveau: 2
voir_aussi: [BACKTEST, LPO, LEAK]
docs:
  - titre: "scikit-learn – Cross-validation"
    url: https://scikit-learn.org/stable/modules/cross_validation.html
defis:
  - affirmation: "Le score de validation, utilisé pour choisir, peut devenir optimiste."
    reponse: vrai
    explication: "On s'y ajuste à force de choisir."
    phrase: "À force de choisir sur la validation, son score devient optimiste."
  - affirmation: "Le jeu de test sert à essayer tous les réglages."
    reponse: faux
    explication: "Il est réservé à la fin."
    phrase: "Elle guide les réglages, tandis que le jeu de test reste intact pour la mesure finale."
---

## Définition

La validation consiste à **évaluer les choix de modèle sur des données non vues à l'entraînement**. Elle guide les réglages, tandis que le jeu de test reste intact pour la mesure finale. La validation croisée fait tourner ce rôle entre plusieurs plis.

## Analogie

Les examens blancs : ils aident à ajuster la révision, l'examen réel ne se passe qu'une fois.

## En pratique

```python
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split

X, y = make_classification(n_samples=100, random_state=0)
X_dev, X_test, y_dev, y_test = train_test_split(X, y, random_state=0)
X_train, X_val, y_train, y_val = train_test_split(
    X_dev, y_dev, random_state=0)   # val : pour choisir
print(len(X_train), len(X_val), len(X_test))
```

## Pièges courants

- Choisir ses hyperparamètres sur le jeu de test : utiliser la validation, et garder le test pour la fin.
- Découper au hasard des données datées : valider sur une période postérieure à l'entraînement.

## À retenir

- Entraîner, valider, tester : trois rôles.
- Le test ne sert pas à choisir.
- À force de choisir sur la validation, son score devient optimiste.
