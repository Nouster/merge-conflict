---
mot: SILHOUETTE
titre: "Score de silhouette"
niveau: 1
voir_aussi: [EUCLIDEAN, CAH, METRIC]
docs:
  - titre: "scikit-learn – silhouette_score"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.silhouette_score.html
defis:
  - affirmation: "Ce score mesure la part de points bien étiquetés."
    reponse: faux
    explication: "Il compare des distances."
    phrase: "Lire ce score comme une accuracy : il n'utilise aucune vraie étiquette."
  - affirmation: "Le score de silhouette va de -1 à 1."
    reponse: vrai
    explication: "Plus il est haut, mieux c'est."
    phrase: "De -1 à 1."
---

## Définition

Le score de **silhouette** vérifie que **chaque point est plus proche de son groupe que du groupe voisin**. Il va de -1 à 1, et plus il est haut, mieux les groupes sont séparés.

## Analogie

Dans une soirée, es-tu plus près de ta bande que de la table d'à côté ?

## En pratique

```python
from sklearn.metrics import silhouette_score

X = [[0], [1], [10], [11]]
print(silhouette_score(X, [0, 0, 1, 1]))   # proche de 1 : bien groupé
print(silhouette_score(X, [0, 1, 0, 1]))   # négatif : mal groupé
```

## Pièges courants

- Lire ce score comme une accuracy : il n'utilise aucune vraie étiquette.
- Lui faire confiance sur des groupes allongés ou en anneaux : il favorise les formes compactes.

## À retenir

- De -1 à 1.
- Aide à choisir le nombre de groupes.
