---
mot: ENSEMBLE
titre: "Méthode d'ensemble"
niveau: 1
voir_aussi: [BAG, VOTING, FOREST]
docs:
  - titre: "scikit-learn – Ensembles"
    url: https://scikit-learn.org/stable/modules/ensemble.html
defis:
  - affirmation: "La diversité des modèles aide un ensemble."
    reponse: vrai
    explication: "Des erreurs différentes se compensent."
    phrase: "La diversité des erreurs fait le gain."
  - affirmation: "Ajouter des copies d'un même modèle corrige ses erreurs."
    reponse: faux
    explication: "Des copies se trompent aux mêmes endroits."
    phrase: "Empiler des modèles presque identiques : ils se trompent ensemble, il faut de la diversité."
---

## Définition

Une **méthode d'ensemble combine les réponses de plusieurs modèles**. Leurs erreurs se compensent en partie, ce qui rend le résultat plus stable ou plus précis.

## Analogie

Un jury : plusieurs avis différents valent souvent mieux qu'un seul, à condition que les jurés ne se copient pas.

## En pratique

```python
from sklearn.ensemble import RandomForestClassifier

X = [[0], [1], [2], [3]]
y = [0, 0, 1, 1]
foret = RandomForestClassifier(n_estimators=50).fit(X, y)  # 50 arbres combinés
print(foret.predict([[2.5]]))
```

## Pièges courants

- Empiler des modèles presque identiques : ils se trompent ensemble, il faut de la diversité.
- Croire qu'un ensemble est toujours le bon choix : il coûte plus cher à servir et s'explique moins bien.

## À retenir

- Plusieurs modèles, une seule réponse.
- La diversité des erreurs fait le gain.
