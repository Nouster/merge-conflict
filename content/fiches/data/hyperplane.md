---
mot: HYPERPLANE
titre: "Hyperplan"
niveau: 1
voir_aussi: [SVM, VECTOR]
docs:
  - titre: "Google – Machine Learning Glossary"
    url: https://developers.google.com/machine-learning/glossary
defis:
  - affirmation: "Un hyperplan peut séparer n'importe quel mélange de classes."
    reponse: faux
    explication: "Il est plat : certains mélanges lui résistent."
    phrase: "Attendre qu'il sépare des classes imbriquées : ajouter des variables ou utiliser un noyau."
  - affirmation: "En deux dimensions, un hyperplan est une simple droite."
    reponse: vrai
    explication: "Il a toujours une dimension de moins que l'espace."
    phrase: "Droite en 2D, plan en 3D, hyperplan au-delà."
---

## Définition

Un **hyperplan** est une **frontière plate qui coupe l'espace en deux**, quel que soit le nombre de dimensions. Les modèles linéaires classent en regardant de quel côté tombe un point.

## Analogie

Un filet de tennis : d'un côté ou de l'autre. L'image s'arrête à trois dimensions, la formule non.

## En pratique

```python
import numpy as np

w, b = np.array([1.0, -1.0]), 0.0
point = np.array([3.0, 1.0])
print(np.sign(w @ point + b))  # le signe donne le côté : 1.0
```

## Pièges courants

- Attendre qu'il sépare des classes imbriquées : ajouter des variables ou utiliser un noyau.
- Confondre la frontière avec une courbe de régression : elle sépare des classes, elle ne prédit pas une valeur.

## À retenir

- Droite en 2D, plan en 3D, hyperplan au-delà.
- Le signe d'un calcul linéaire donne le côté.
