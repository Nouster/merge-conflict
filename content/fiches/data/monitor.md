---
mot: MONITOR
titre: "Monitoring"
niveau: 3
voir_aussi: [DEPLOY, RETRAIN, FEEDBACK]
docs:
  - titre: "Google – Rules of Machine Learning"
    url: https://developers.google.com/machine-learning/guides/rules-of-ml
defis:
  - affirmation: "Surveiller un modèle, c'est mesurer en continu et réagir quand il le faut."
    reponse: vrai
    explication: "Mesurer sans réagir ne sert à rien."
    phrase: "Surveiller, c'est **mesurer en continu une valeur qui doit déclencher une réaction**, à l'entraînement (perte de validation) comme en production (erreurs, dérive)."
  - affirmation: "Surveiller le CPU et la latence suffit pour un modèle."
    reponse: faux
    explication: "Il peut se tromper vite."
    phrase: "Ne surveiller que CPU et latence : suivre aussi la distribution des entrées et des prédictions."
---

## Définition

Surveiller, c'est **mesurer en continu une valeur qui doit déclencher une réaction**, à l'entraînement (perte de validation) comme en production (erreurs, dérive).

## Analogie

Le tableau de bord d'une voiture : on agit dès qu'un voyant s'allume, avant la panne.

## En pratique

```python
import numpy as np

reference = np.random.default_rng(0).normal(0, 1, 1000)
recent = np.random.default_rng(1).normal(0.8, 1, 1000)

ecart = abs(recent.mean() - reference.mean()) / reference.std()
if ecart > 0.3:  # seuil d'alerte
    print("ALERTE dérive :", round(ecart, 2))
```

## Pièges courants

- Ne surveiller que CPU et latence : suivre aussi la distribution des entrées et des prédictions.
- Créer des alertes sans action prévue : associer à chacune un responsable et une procédure.

## À retenir

- Entrées, sorties, performance.
- Une alerte appelle une action.
