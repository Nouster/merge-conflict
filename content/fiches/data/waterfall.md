---
mot: WATERFALL
titre: "Graphique en cascade (waterfall)"
niveau: 2
voir_aussi: [EFFECT, DISTRIBUTION]
docs:
  - titre: "Plotly – Waterfall charts"
    url: https://plotly.com/python/waterfall-charts/
defis:
  - affirmation: "Chaque barre intermédiaire démarre là où la précédente s'arrête."
    reponse: vrai
    explication: "C'est ce qui forme la cascade."
    phrase: "Chaque barre part de la fin de la précédente."
  - affirmation: "Ce graphique sert d'abord à montrer une répartition de valeurs."
    reponse: faux
    explication: "Il décompose un écart entre deux totaux."
    phrase: "Il explique un écart, pas une répartition."
---

## Définition

Un graphique **waterfall** montre **comment des contributions successives font passer d'une valeur de départ à une valeur d'arrivée**. Chaque barre part de la fin de la précédente.

## Analogie

Un relevé de compte lu ligne à ligne : solde initial, dépenses, rentrées, puis solde final.

## En pratique

```python
import plotly.graph_objects as go

fig = go.Figure(go.Waterfall(
    x=["Départ", "Ventes", "Coûts", "Fin"],
    measure=["absolute", "relative", "relative", "total"],  # barres flottantes
    y=[100, 40, -25, 0],
))
```

## Pièges courants

- Empiler trop de petites étapes : regrouper les contributions mineures.
- Lire l'ordre comme une chronologie alors qu'il est arbitraire : le préciser sur le graphique.

## À retenir

- Il explique un écart, pas une répartition.
- Couleurs distinctes pour hausses et baisses.
