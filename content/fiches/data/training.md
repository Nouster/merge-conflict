---
mot: TRAINING
titre: "Training"
niveau: 2
voir_aussi: [STOPPING, SCALER]
docs:
  - titre: "scikit-learn – Cross-validation"
    url: https://scikit-learn.org/stable/modules/cross_validation.html
defis:
  - affirmation: "Pendant l'inférence, les paramètres du modèle restent figés."
    reponse: vrai
    explication: "Le modèle ne fait que répondre."
    phrase: "L'inférence vient ensuite : les paramètres restent figés et le modèle répond."
  - affirmation: "Chaque appel à `predict` améliore le modèle."
    reponse: faux
    explication: "La prédiction ne modifie rien."
    phrase: "Croire qu'appeler `predict` fait progresser le modèle : seul un apprentissage change les paramètres."
---

## Définition

Le **training** est la phase où **le modèle ajuste ses paramètres sur des exemples**. L'inférence vient ensuite : les paramètres restent figés et le modèle répond.

## Analogie

Les répétitions d'un orchestre : on corrige jusqu'au concert, pas pendant.

## En pratique

```python
from sklearn.linear_model import LogisticRegression

X = [[1], [2], [8], [9]]
y = [0, 0, 1, 1]
model = LogisticRegression().fit(X, y)   # apprentissage
print(model.predict([[7]]))              # inférence : rien ne change
```

## Pièges courants

- Juger le modèle sur les exemples déjà appris : le score est flatteur ; évaluer sur des données mises de côté.
- Croire qu'appeler `predict` fait progresser le modèle : seul un apprentissage change les paramètres.

## À retenir

- `fit` apprend, `predict` applique.
- Évaluer sur des données non vues.
