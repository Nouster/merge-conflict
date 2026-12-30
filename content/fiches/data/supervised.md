---
mot: SUPERVISED
titre: "Apprentissage supervisé"
niveau: 3
voir_aussi: [UNSUPERVISED, LABELED, TRAINING]
docs:
  - titre: "scikit-learn – Supervised learning"
    url: https://scikit-learn.org/stable/supervised_learning.html
defis:
  - affirmation: "L'apprentissage supervisé exige des exemples avec leur réponse attendue."
    reponse: vrai
    explication: "Les étiquettes guident."
    phrase: "L'apprentissage supervisé **apprend à partir d'exemples accompagnés de la réponse attendue**."
  - affirmation: "Un modèle supervisé corrige de lui-même les étiquettes fausses."
    reponse: faux
    explication: "Il les apprend telles quelles."
    phrase: "Faire confiance aux étiquettes : le modèle reproduit leurs erreurs, auditez un échantillon."
---

## Définition

L'apprentissage supervisé **apprend à partir d'exemples accompagnés de la réponse attendue**. Classification d'intentions ou prédiction d'un montant : le coût principal est souvent l'annotation.

## Analogie

Réviser avec un cahier d'exercices corrigés.

## En pratique

```python
from sklearn.linear_model import LogisticRegression

X = [[0.1], [0.3], [0.8], [0.9]]
y = [0, 0, 1, 1]  # réponses attendues

modele = LogisticRegression().fit(X, y)
print(modele.predict([[0.2], [0.85]]))
```

## Pièges courants

- Faire confiance aux étiquettes : le modèle reproduit leurs erreurs, auditez un échantillon.
- Mesurer sur les exemples appris : le score flatte, gardez des données jamais vues.

## À retenir

- Des entrées et des réponses.
- La qualité des étiquettes plafonne le modèle.
