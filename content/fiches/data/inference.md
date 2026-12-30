---
mot: INFERENCE
titre: "Inférence"
niveau: 3
voir_aussi: [SERVE, EVAL, DEPLOY]
docs:
  - titre: "Google – Static versus dynamic inference"
    url: https://developers.google.com/machine-learning/crash-course/production-ml-systems/static-vs-dynamic-inference
defis:
  - affirmation: "Pendant l'inférence, les poids du modèle restent fixes."
    reponse: vrai
    explication: "Il n'y a pas d'apprentissage."
    phrase: "Les poids ne changent pas."
  - affirmation: "Une bonne latence moyenne garantit que toutes les requêtes sont rapides."
    reponse: faux
    explication: "Les lentes se cachent dans la queue."
    phrase: "Mesurer seulement la latence moyenne : suivre aussi les centiles élevés sous charge."
---

## Définition

L'**inférence** est **l'utilisation d'un modèle entraîné pour produire des prédictions** sur de nouvelles données. Elle se juge sur la latence, le débit et le coût autant que sur la qualité.

## Analogie

Après des années d'études, la consultation : le médecin applique ce qu'il sait à un nouveau patient.

## En pratique

```python
import time
import numpy as np
from sklearn.linear_model import LogisticRegression

X = np.array([[0.0], [1.0], [2.0], [3.0]])
model = LogisticRegression().fit(X, [0, 0, 1, 1])  # entraînement

t = time.perf_counter()
pred = model.predict([[2.5]])                      # inférence
print(pred, time.perf_counter() - t < 1)           # [1] True
```

## Pièges courants

- Mesurer seulement la latence moyenne : suivre aussi les centiles élevés sous charge.
- Recoder la préparation des données pour le service : réutiliser le même pipeline qu'à l'entraînement.

## À retenir

- Les poids ne changent pas.
- En lot ou en temps réel.
- Latence, débit et coût se surveillent.
