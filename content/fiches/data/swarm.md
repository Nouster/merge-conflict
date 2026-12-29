---
mot: SWARM
titre: "Swarm plot"
niveau: 2
voir_aussi: [DISTRIBUTION, HEAT]
docs:
  - titre: "seaborn – swarmplot"
    url: https://seaborn.pydata.org/generated/seaborn.swarmplot.html
defis:
  - affirmation: "La position latérale d'un point ne mesure rien."
    reponse: vrai
    explication: "Elle évite seulement le recouvrement."
    phrase: "Interpréter la position latérale comme une mesure : elle ne sert qu'à séparer les points."
  - affirmation: "Ce graphique convient très bien à des millions de points."
    reponse: faux
    explication: "Il manque vite de place."
    phrase: "Réservé aux petits et moyens jeux."
---

## Définition

Un **swarm** plot affiche **chaque observation** d'une variable numérique par catégorie, en les **décalant pour éviter les chevauchements**. La largeur de l'essaim suggère la densité.

## Analogie

Une foule à un guichet : chacun se décale d'un pas pour rester visible, et l'attroupement montre où les gens se pressent.

## En pratique

```python
import pandas as pd
import seaborn as sns

df = pd.DataFrame({"groupe": list("AAAABBBB"),
                   "temps": [3, 3, 4, 7, 5, 6, 6, 6]})
sns.swarmplot(data=df, x="groupe", y="temps")  # aucun point masqué
```

## Pièges courants

- L'employer sur des milliers de points : préférer un violon ou une boîte.
- Interpréter la position latérale comme une mesure : elle ne sert qu'à séparer les points.

## À retenir

- Tous les points visibles.
- Réservé aux petits et moyens jeux.
