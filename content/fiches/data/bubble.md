---
mot: BUBBLE
titre: "Graphique à bulles"
niveau: 2
voir_aussi: [RADAR, CONTOUR]
docs:
  - titre: "Matplotlib – pyplot.scatter"
    url: https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.scatter.html
defis:
  - affirmation: "La taille des disques ajoute une troisième information."
    reponse: vrai
    explication: "C'est ce qui le distingue d'un nuage simple."
    phrase: "la surface de chaque disque encode une troisième variable"
  - affirmation: "Il faut rendre le rayon proportionnel à la variable."
    reponse: faux
    explication: "La surface croît alors au carré."
    phrase: "Donner la variable au rayon : la faire porter par la surface, sinon les grandes valeurs sont exagérées."
---

## Définition

Un bubble chart est un nuage de points où **la surface de chaque disque encode une troisième variable**. Un nuage ordinaire ne montre que x et y.

## Analogie

Une carte des villes : la position dit où, la taille du rond dit combien d'habitants.

## En pratique

```python
import matplotlib.pyplot as plt

charge = [10, 30, 50]
latence = [20, 35, 90]
requetes = [100, 400, 900]
plt.scatter(charge, latence, s=requetes, alpha=0.5)  # s = surface en points²
plt.show()
```

## Pièges courants

- Donner la variable au rayon : la faire porter par la surface, sinon les grandes valeurs sont exagérées.
- Superposer des dizaines de grands disques : ajouter de la transparence ou limiter leur nombre.

## À retenir

- x, y et une taille.
- La surface, pas le rayon.
