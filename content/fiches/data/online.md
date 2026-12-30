---
mot: ONLINE
titre: "Online learning (apprentissage en ligne)"
niveau: 1
voir_aussi: [SGD, OFFLINE]
docs:
  - titre: "scikit-learn – Incremental learning"
    url: https://scikit-learn.org/stable/computing/scaling_strategies.html#incremental-learning
defis:
  - affirmation: "`partial_fit` permet d'apprendre lot après lot."
    reponse: vrai
    explication: "Il complète l'apprentissage."
    phrase: "utiliser `partial_fit`"
  - affirmation: "Appeler `fit` sur un nouveau lot conserve ce qui a été appris avant."
    reponse: faux
    explication: "`fit` repart de zéro."
    phrase: "il repart de zéro"
---

## Définition

L'apprentissage en ligne **met à jour le modèle au fil des nouvelles données**, sans tout réentraîner. Il convient aux flux et aux volumes qui ne tiennent pas en mémoire.

## Analogie

Apprendre une ville en y marchant chaque jour, plutôt que d'étudier tout le plan d'un coup.

## En pratique

```python
from sklearn.linear_model import SGDClassifier

clf = SGDClassifier()
clf.partial_fit([[0], [1]], [0, 1], classes=[0, 1])  # 1er lot
clf.partial_fit([[2]], [1])  # la suite arrive
```

## Pièges courants

- Appeler `fit` à chaque lot : il repart de zéro, utiliser `partial_fit`.
- Laisser apprendre sans surveillance : suivre les performances pour repérer une dérive.

## À retenir

- Mise à jour par petits lots.
- À surveiller dans la durée.
