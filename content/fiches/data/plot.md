---
mot: PLOT
titre: Plot (pyplot)
niveau: 2
voir_aussi: [PYPLOT, REGPLOT, SUBPLOT]
docs:
  - titre: Matplotlib – pyplot.plot
    url: https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.plot.html
defis:
  - affirmation: "Des abscisses non triées peuvent produire une ligne en zigzag."
    reponse: vrai
    explication: "C'est l'ordre des données qui compte."
    phrase: "Passer des abscisses dans le désordre : la ligne zigzague, il faut trier les données avant."
  - affirmation: "`plt.plot` trie automatiquement les abscisses."
    reponse: faux
    explication: "Les segments suivent l'ordre fourni."
    phrase: "`plt.plot` trace **des points reliés par des segments, dans l'ordre où on les donne**."
---

## Définition

`plt.plot` trace **des points reliés par des segments, dans l'ordre où on les donne**. Il convient à une évolution continue, là où un nuage de points montre des observations indépendantes.

## Analogie

Le jeu des points à relier : le crayon suit les numéros, pas la position sur la feuille.

## En pratique

```python
import matplotlib.pyplot as plt

mois = [1, 2, 3, 4]
ventes = [10, 14, 13, 18]
plt.plot(mois, ventes, marker="o")  # relie les points dans l'ordre
plt.xlabel("mois")
plt.show()
```

## Pièges courants

- Passer des abscisses dans le désordre : la ligne zigzague, il faut trier les données avant.
- Relier des catégories sans ordre : un diagramme en barres convient mieux.

## À retenir

- `plot` relie, `scatter` pose des points.
- L'ordre des données dessine la ligne.
