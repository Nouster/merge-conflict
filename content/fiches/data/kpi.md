---
mot: KPI
titre: "Indicateur clé de performance"
niveau: 2
voir_aussi: [UPLIFT, PROFILING]
docs:
  - titre: "Wikipedia – Performance indicator"
    url: https://en.wikipedia.org/wiki/Performance_indicator
defis:
  - affirmation: "Toutes les métriques ne sont pas des KPI."
    reponse: vrai
    explication: "Seules les pilotes le sont."
    phrase: "Toute métrique se mesure ; seules quelques-unes pilotent des décisions."
  - affirmation: "Plus on suit d'indicateurs, mieux on pilote."
    reponse: faux
    explication: "L'attention se disperse."
    phrase: "Suivre trente chiffres à la fois : plus rien ne guide ; en garder quelques-uns liés à l'objectif."
---

## Définition

Un **KPI** est **un indicateur choisi pour suivre un objectif** précis. Toute métrique se mesure ; seules quelques-unes pilotent des décisions.

## Analogie

Le tableau de bord d'une voiture : quelques cadrans utiles, pas tous les capteurs du moteur.

## En pratique

```python
import pandas as pd

visites = pd.DataFrame({"jour": ["lun", "mar"], "visites": [200, 250],
                        "achats": [10, 20]})
visites["conversion"] = visites["achats"] / visites["visites"]  # suivi
print(visites)
```

## Pièges courants

- Suivre trente chiffres à la fois : plus rien ne guide ; en garder quelques-uns liés à l'objectif.
- Récompenser un chiffre sans garde-fou : on finit par l'optimiser au détriment du but ; le doubler d'un contre-indicateur.

## À retenir

- Lié à un objectif.
- Peu nombreux, bien définis.
