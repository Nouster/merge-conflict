---
mot: MIXTURE
titre: "Modèle de mélange (mixture)"
niveau: 1
voir_aussi: [CAH, SILHOUETTE, VARIANCE]
docs:
  - titre: "scikit-learn – Modèles de mélange"
    url: https://scikit-learn.org/stable/modules/mixture.html
defis:
  - affirmation: "Le nombre de composantes est découvert automatiquement."
    reponse: faux
    explication: "On le fixe."
    phrase: "Croire que le nombre de groupes se trouve seul : il se choisit, par exemple avec le BIC."
  - affirmation: "Un mélange gaussien donne des probabilités d'appartenance."
    reponse: vrai
    explication: "L'affectation est douce."
    phrase: "Appartenance en probabilités."
---

## Définition

Un modèle de **mixture** (mélange) suppose que les données viennent de **plusieurs lois superposées**. Il donne à chaque point une probabilité d'appartenir à chaque groupe.

## Analogie

Des tailles d'adultes et d'enfants mêlées : deux bosses à démêler.

## En pratique

```python
from sklearn.mixture import GaussianMixture

X = [[1], [2], [3], [10], [11], [12]]
gm = GaussianMixture(n_components=2, random_state=0).fit(X)
print(gm.predict_proba([[6]]))   # une probabilité par groupe
```

## Pièges courants

- Croire que le nombre de groupes se trouve seul : il se choisit, par exemple avec le BIC.
- Supposer des cloches pour tout : des groupes en anneaux s'y prêtent mal.

## À retenir

- Plusieurs lois superposées.
- Appartenance en probabilités.
