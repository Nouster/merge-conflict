---
mot: IFOREST
titre: "Isolation Forest (iForest)"
niveau: 1
voir_aussi: [VOTE, KNN, ALGORITHM]
docs:
  - titre: "scikit-learn – IsolationForest"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.IsolationForest.html
defis:
  - affirmation: "Un -1 prouve qu'il y a une fraude."
    reponse: faux
    explication: "C'est un soupçon."
    phrase: "Lire -1 comme une classe connue : c'est une alerte à examiner."
  - affirmation: "Une anomalie s'isole en moins de coupes qu'un point normal."
    reponse: vrai
    explication: "Elle est à l'écart."
    phrase: "Vite isolé = suspect."
---

## Définition

**iForest** (Isolation Forest) **repère les anomalies en coupant les données au hasard**. Un point étrange se retrouve isolé en très peu de coupes.

## Analogie

Au jeu des devinettes, la personne en costume de homard se trouve en une question.

## En pratique

```python
from sklearn.ensemble import IsolationForest

X = [[10], [11], [9], [10], [12], [95]]
modele = IsolationForest(random_state=0).fit(X)
print(modele.predict(X))   # -1 désigne une anomalie, 1 un point normal
```

## Pièges courants

- Lire -1 comme une classe connue : c'est une alerte à examiner.
- Laisser `contamination` au hasard : la régler selon la part d'anomalies attendue.

## À retenir

- Vite isolé = suspect.
- Aucune étiquette nécessaire.
