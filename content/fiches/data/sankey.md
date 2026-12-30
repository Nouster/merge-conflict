---
mot: SANKEY
titre: "Diagramme de Sankey"
niveau: 2
voir_aussi: [DONUT, LEGEND]
docs:
  - titre: "Matplotlib – matplotlib.sankey"
    url: https://matplotlib.org/stable/api/sankey_api.html
defis:
  - affirmation: "Dans un Sankey, la largeur d'une bande représente une quantité."
    reponse: vrai
    explication: "C'est son principe."
    phrase: "Un diagramme de **Sankey** représente **des flux par des bandes dont la largeur est proportionnelle à la quantité**."
  - affirmation: "Plus un Sankey a de petits flux, plus il est lisible."
    reponse: faux
    explication: "Ils s'emmêlent."
    phrase: "Dessiner des dizaines de petits flux : le graphe devient un plat de nouilles ; les regrouper."
---

## Définition

Un diagramme de **Sankey** représente **des flux par des bandes dont la largeur est proportionnelle à la quantité**. Un graphe de réseau montre des liens ; lui montre des volumes qui circulent.

## Analogie

Une rivière qui se divise en bras : plus il y a d'eau, plus le bras est large.

## En pratique

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.sankey import Sankey

fig, ax = plt.subplots()
Sankey(ax=ax, flows=[100, -70, -30],  # entrée positive, sorties négatives
       labels=["visites", "départs", "achats"],
       orientations=[0, 0, -1], scale=0.01).finish()
```

## Pièges courants

- Dessiner des dizaines de petits flux : le graphe devient un plat de nouilles ; les regrouper.
- Oublier de vérifier que les entrées égalent les sorties : une perte disparaît ; l'afficher.

## À retenir

- Largeur = quantité.
- Idéal pour les parcours et pertes.
