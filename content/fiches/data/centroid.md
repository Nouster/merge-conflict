---
mot: CENTROID
titre: "Centroïde"
niveau: 1
voir_aussi: [DISTANCE, CLUSTER]
docs:
  - titre: "scikit-learn – Clustering"
    url: https://scikit-learn.org/stable/modules/clustering.html
defis:
  - affirmation: "Le centroïde est toujours l'un des points du jeu de données."
    reponse: faux
    explication: "C'est une moyenne, pas un membre."
    phrase: "Le prendre pour un exemple réel : c'est une moyenne, souvent sans équivalent dans les données."
  - affirmation: "K-Means recalcule la position des centres au fil des tours."
    reponse: vrai
    explication: "Après chaque affectation, chaque centre devient la moyenne de ses points."
    phrase: "K-Means alterne affectation et recalcul des centres."
---

## Définition

Le **centroïde** est le **point moyen des membres d'un groupe**. Il résume tout le groupe en un seul point, ce qui permet de ranger un nouveau venu à la distance la plus courte.

## Analogie

Le point de rendez-vous au milieu d'un groupe d'amis : il peut tomber là où personne n'habite.

## En pratique

```python
import numpy as np

groupe = np.array([[1, 2], [3, 4], [5, 6]])
centre = groupe.mean(axis=0)  # moyenne colonne par colonne
print(centre)  # [3. 4.]
```

## Pièges courants

- Le prendre pour un exemple réel : c'est une moyenne, souvent sans équivalent dans les données.
- Ignorer les valeurs extrêmes : un seul point très loin déplace la moyenne.

## À retenir

- Centroïde = moyenne des points du groupe.
- K-Means alterne affectation et recalcul des centres.
