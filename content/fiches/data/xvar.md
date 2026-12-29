---
mot: XVAR
titre: "xvar (variable explicative)"
niveau: 1
voir_aussi: [PREDICTOR, OUTCOME, SLOPE]
docs:
  - titre: "Google – Machine Learning Glossary : feature"
    url: https://developers.google.com/machine-learning/glossary#feature
defis:
  - affirmation: "La variable explicative se place par convention à l'horizontale."
    reponse: vrai
    explication: "C'est l'usage des graphiques."
    phrase: "L'explicative va sur l'axe horizontal."
  - affirmation: "Échanger x et y redonne toujours la même droite de régression."
    reponse: faux
    explication: "Les écarts minimisés ne sont plus les mêmes."
    phrase: "Inverser les deux variables : prédire le prix par la surface ne donne pas la même droite que l'inverse."
---

## Définition

**xvar est un nom de code courant pour la variable explicative**, celle qu'on place à l'horizontale. Elle sert à expliquer ou prédire l'autre, souvent nommée yvar.

## Analogie

Dans « temps de cuisson selon le poids », le poids est ce qu'on connaît d'abord : il va en bas du graphique.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"surface": [30, 50], "prix": [100, 160]})
xvar, yvar = "surface", "prix"  # ce qui explique, puis ce qu'on explique
X = df[[xvar]]  # doubles crochets : un tableau à deux dimensions
y = df[yvar]
```

## Pièges courants

- Passer une seule colonne à une dimension à `fit` : scikit-learn attend un tableau à deux dimensions pour les entrées.
- Inverser les deux variables : prédire le prix par la surface ne donne pas la même droite que l'inverse.

## À retenir

- L'explicative va sur l'axe horizontal.
- L'échanger avec la cible change le modèle.
