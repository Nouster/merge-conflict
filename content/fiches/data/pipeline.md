---
mot: PIPELINE
titre: "Pipeline"
niveau: 1
voir_aussi: [FIT, ESTIMATOR]
docs:
  - titre: "scikit-learn – Pipelines and composite estimators"
    url: https://scikit-learn.org/stable/modules/compose.html
defis:
  - affirmation: "Un pipeline s'utilise comme un modèle, avec `fit` et `predict`."
    reponse: vrai
    explication: "La dernière étape fournit la prédiction."
    phrase: "Un pipeline s'entraîne et prédit comme un modèle."
  - affirmation: "Il est sans danger de normaliser tout le jeu avant de séparer train et test."
    reponse: faux
    explication: "Le test influencerait la préparation."
    phrase: "Normaliser tout le jeu avant de le découper : mettre la normalisation dans le pipeline évite la fuite de données."
---

## Définition

Un pipeline est **une chaîne d'étapes de préparation et de modèle, utilisée comme un seul estimateur**. Les mêmes transformations s'appliquent ainsi à l'entraînement et à la prédiction.

## Analogie

Une chaîne de montage : chaque poste reçoit la pièce du précédent, toujours dans le même ordre.

## En pratique

```python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Ridge

model = make_pipeline(StandardScaler(), Ridge())  # un seul objet
model.fit([[1], [2], [3]], [2, 4, 6])
print(model.predict([[4]]))
```

## Pièges courants

- Normaliser tout le jeu avant de le découper : mettre la normalisation dans le pipeline évite la fuite de données.
- Refaire la préparation à la main en production : réutiliser le pipeline entraîné.

## À retenir

- Un pipeline s'entraîne et prédit comme un modèle.
- Il protège de la fuite de données en validation croisée.
