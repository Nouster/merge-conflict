---
mot: SCATTERPLOT
titre: "Scatter plot (nuage de points)"
niveau: 2
voir_aussi: [HEXBIN, BOXPLOT, BAND]
docs:
  - titre: "Matplotlib – scatter"
    url: https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.scatter.html
defis:
  - affirmation: "Une relation forte peut avoir une corrélation nulle."
    reponse: vrai
    explication: "La corrélation ne voit que le linéaire."
    phrase: "Une relation forte peut avoir une corrélation nulle."
  - affirmation: "Un nuage qui monte prouve que X cause Y."
    reponse: faux
    explication: "Un autre facteur peut agir."
    phrase: "Conclure à une cause parce que les points montent ensemble : un troisième facteur peut expliquer les deux."
---

## Définition

Un scatter plot **place un point par observation, avec une variable sur chaque axe**. Il montre la forme d'une relation, les groupes et les points isolés, qu'un seul chiffre comme la corrélation peut cacher.

## Analogie

Des fléchettes sur un mur : leur répartition dit plus que leur position moyenne.

## En pratique

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

x = [-3, -2, -1, 0, 1, 2, 3]
y = [v ** 2 for v in x]     # lien fort, corrélation nulle
plt.scatter(x, y)           # un point par observation
plt.savefig("nuage.png")
```

## Pièges courants

- Tracer des milliers de points opaques : ils se recouvrent, utiliser de la transparence ou un hexbin.
- Conclure à une cause parce que les points montent ensemble : un troisième facteur peut expliquer les deux.

## À retenir

- Deux variables, un point par ligne.
- Toujours regarder avant de résumer.
- Une relation forte peut avoir une corrélation nulle.
