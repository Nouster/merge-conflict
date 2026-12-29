---
mot: DONUT
titre: "Graphique en donut"
niveau: 2
voir_aussi: [LEGEND, SANKEY]
docs:
  - titre: "Matplotlib – Pie and donut labels"
    url: https://matplotlib.org/stable/gallery/pie_and_polar_charts/pie_and_donut_labels.html
defis:
  - affirmation: "Des barres permettent de comparer des parts plus précisément qu'un anneau."
    reponse: vrai
    explication: "L'œil juge mieux les longueurs que les arcs."
    phrase: "Comparer des parts proches d'un anneau à l'autre : l'œil juge mal les arcs ; utiliser des longueurs."
  - affirmation: "Un donut reste lisible avec un grand nombre de catégories."
    reponse: faux
    explication: "Les arcs deviennent trop fins."
    phrase: "Y mettre douze catégories : les arcs deviennent illisibles ; regrouper ou passer aux barres."
---

## Définition

Un graphique en **donut** est **un camembert au centre évidé**, qui montre les parts d'un tout. Le trou peut accueillir un total.

## Analogie

Une couronne des rois découpée en parts inégales.

## En pratique

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.pie([60, 30, 10], labels=["web", "mobile", "autre"],
       wedgeprops={"width": 0.4})  # l'anneau laisse un trou
```

## Pièges courants

- Y mettre douze catégories : les arcs deviennent illisibles ; regrouper ou passer aux barres.
- Comparer des parts proches d'un anneau à l'autre : l'œil juge mal les arcs ; utiliser des longueurs.

## À retenir

- Parts d'un tout, peu nombreuses.
- Les barres comparent mieux.
