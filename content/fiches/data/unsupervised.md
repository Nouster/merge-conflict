---
mot: UNSUPERVISED
titre: "Apprentissage non supervisé"
niveau: 1
voir_aussi: [CLUSTER, DBSCAN, LABELED]
docs:
  - titre: "scikit-learn – Unsupervised learning"
    url: https://scikit-learn.org/stable/unsupervised_learning.html
defis:
  - affirmation: "Le clustering est une tâche non supervisée."
    reponse: vrai
    explication: "Il regroupe sans étiquettes."
    phrase: "**données sans étiquettes**"
  - affirmation: "Les groupes trouvés ont forcément un sens métier."
    reponse: faux
    explication: "Ils doivent être vérifiés."
    phrase: "il faut les examiner avec quelqu'un du métier"
---

## Définition

L'apprentissage non supervisé travaille sur des **données sans étiquettes** pour y trouver une structure. Il sert à regrouper, réduire la dimension ou repérer des anomalies.

## Analogie

Trier une caisse de pièces inconnues : on fait des tas par ressemblance, sans mode d'emploi.

## En pratique

```python
from sklearn.cluster import KMeans

X = [[1], [2], [10], [11]]                  # aucune étiquette
km = KMeans(n_clusters=2, n_init=10).fit(X)
print(km.labels_)
```

## Pièges courants

- Prendre les groupes pour une vérité : il faut les examiner avec quelqu'un du métier.
- Oublier de mettre les variables à la même échelle : standardiser avant de calculer des distances.

## À retenir

- Pas de réponse attendue fournie.
- Clustering et réduction de dimension en sont des exemples.
