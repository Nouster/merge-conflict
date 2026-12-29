---
mot: AUTOML
titre: "AutoML"
niveau: 1
voir_aussi: [PIPELINE, TUNE]
docs:
  - titre: "scikit-learn – Tuning hyper-parameters"
    url: https://scikit-learn.org/stable/modules/grid_search.html
  - titre: "Google – Machine Learning Glossary : AutoML"
    url: https://developers.google.com/machine-learning/glossary#automl
defis:
  - affirmation: "L'AutoML ne dispense pas de vérifier ses données."
    reponse: vrai
    explication: "Une fuite passe aussi bien."
    phrase: "contrôler d'abord les fuites et les erreurs"
  - affirmation: "L'AutoML remplace la compréhension du problème."
    reponse: faux
    explication: "Elle reste nécessaire."
    phrase: "sans remplacer la compréhension du problème"
---

## Définition

L'AutoML **automatise le choix des prétraitements, des modèles et des réglages**. Il fait gagner du temps, sans remplacer la compréhension du problème.

## Analogie

Un robot cuiseur : il enchaîne les étapes, mais ne choisit pas vos courses.

## En pratique

```python
from sklearn.linear_model import Ridge
from sklearn.model_selection import GridSearchCV

# mini version : essayer plusieurs réglages tout seul
search = GridSearchCV(Ridge(), {"alpha": [0.1, 1, 10]}, cv=2)
search.fit([[1], [2], [3], [4]], [2, 4, 6, 8])
```

## Pièges courants

- Lui donner des données sans les vérifier : contrôler d'abord les fuites et les erreurs.
- Croire le meilleur score sans jeu à part : garder un test final intact.

## À retenir

- Automatise les essais.
- La définition du problème reste humaine.
