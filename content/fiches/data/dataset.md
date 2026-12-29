---
mot: DATASET
titre: "Jeu de données"
niveau: 1
voir_aussi: [INSTANCE, UNSEEN]
docs:
  - titre: "scikit-learn – Dataset loading utilities"
    url: https://scikit-learn.org/stable/datasets.html
defis:
  - affirmation: "Un score mesuré sur les données d'entraînement suffit à juger un modèle."
    reponse: faux
    explication: "Il faut des données mises de côté."
    phrase: "Évaluer le modèle sur les données d'entraînement : mettre de côté un jeu de test avant tout."
  - affirmation: "Un modèle ne peut pas apprendre un cas que ses données ne montrent jamais, ni rien qui s'en approche."
    reponse: vrai
    explication: "Il n'a que ses exemples pour se faire une idée."
    phrase: "Ce que les données ne montrent pas, le modèle ne l'apprend pas."
---

## Définition

Un **dataset** est une **collection d'exemples décrits de la même façon**, dont un modèle tire ses régularités. On en garde une partie de côté pour vérifier qu'il a appris autre chose que la liste.

## Analogie

Un classeur de recettes : chaque fiche a les mêmes rubriques, et l'on peut comparer.

## En pratique

```python
from sklearn.datasets import load_iris

X, y = load_iris(return_X_y=True)
print(X.shape)  # (150, 4) : 150 exemples, 4 mesures
```

## Pièges courants

- Évaluer le modèle sur les données d'entraînement : mettre de côté un jeu de test avant tout.
- Croire qu'un gros volume suffit : vérifier d'abord qu'il ressemble aux cas réels.

## À retenir

- Une ligne par exemple, une colonne par caractéristique.
- Ce que les données ne montrent pas, le modèle ne l'apprend pas.
